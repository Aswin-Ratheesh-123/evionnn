import { NextRequest, NextResponse } from "next/server";
import { SubmissionType, addSubmission } from "@/lib/contentStore";

const ALLOWED_TYPES: SubmissionType[] = ["partner", "land", "contact", "host_modal"];
const MAX_PAYLOAD_BYTES = 450 * 1024;
const DATA_IMAGE_RE = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;

const submitWindows = new Map<string, { count: number; resetAt: number }>();
const MAX_SUBMISSIONS_PER_WINDOW = 20;
const WINDOW_MS = 10 * 60 * 1000;

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "local";
}

function purgeExpiredWindows(now: number): void {
  if (submitWindows.size < 1000) return;
  for (const [key, entry] of submitWindows.entries()) {
    if (now > entry.resetAt) submitWindows.delete(key);
  }
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  purgeExpiredWindows(now);
  const entry = submitWindows.get(ip);
  if (!entry || now > entry.resetAt) {
    submitWindows.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_SUBMISSIONS_PER_WINDOW) return true;
  entry.count += 1;
  return false;
}

function isSameOriginSubmit(req: NextRequest): boolean {
  const fetchSite = req.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite === "cross-site") return false;
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host.toLowerCase();
    const hostHeader = (
      req.headers.get("x-forwarded-host") ||
      req.headers.get("host") ||
      req.nextUrl.host
    )
      .split(",")[0]
      .trim()
      .toLowerCase();
    return originHost === hostHeader;
  } catch {
    return false;
  }
}

function sanitizeDetails(raw: unknown): Record<string, unknown> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const source = raw as Record<string, unknown>;
  const safe: Record<string, unknown> = {};
  let keysAdded = 0;

  for (const [k, v] of Object.entries(source)) {
    if (keysAdded >= 20) break;
    if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
    const cleanKey = k.slice(0, 50);

    if (cleanKey === "photos" && Array.isArray(v)) {
      safe.photos = v.slice(0, 3).map((item) => {
        if (!item || typeof item !== "object" || Array.isArray(item)) {
          return { name: "photo" };
        }
        const photoObj = item as Record<string, unknown>;
        const thumb =
          typeof photoObj.thumbnail === "string" &&
          photoObj.thumbnail.length <= 120_000 &&
          DATA_IMAGE_RE.test(photoObj.thumbnail)
            ? photoObj.thumbnail
            : undefined;
        return {
          name: typeof photoObj.name === "string" ? photoObj.name.slice(0, 120) : "photo",
          sizeBytes:
            typeof photoObj.sizeBytes === "number" && Number.isFinite(photoObj.sizeBytes)
              ? Math.max(0, Math.min(5 * 1024 * 1024, photoObj.sizeBytes))
              : undefined,
          ...(thumb ? { thumbnail: thumb } : {}),
        };
      });
      keysAdded++;
      continue;
    }

    if (typeof v === "string") {
      safe[cleanKey] = v.trim().slice(0, 500);
      keysAdded++;
    } else if (typeof v === "number" && Number.isFinite(v)) {
      safe[cleanKey] = v;
      keysAdded++;
    } else if (typeof v === "boolean") {
      safe[cleanKey] = v;
      keysAdded++;
    }
  }

  return safe;
}

export async function POST(req: NextRequest) {
  if (!isSameOriginSubmit(req)) {
    return NextResponse.json(
      { error: "Cross-origin form submissions are not allowed." },
      { status: 403 }
    );
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a few minutes." },
      { status: 429 }
    );
  }

  try {
    const rawText = await req.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_PAYLOAD_BYTES) {
      return NextResponse.json(
        { error: "Submission payload exceeds size limit." },
        { status: 413 }
      );
    }

    const body = JSON.parse(rawText) as {
      type?: SubmissionType;
      name?: string;
      phone?: string;
      email?: string;
      location?: string;
      summary?: string;
      details?: unknown;
    };

    const type = body?.type && ALLOWED_TYPES.includes(body.type) ? body.type : "contact";
    const name = String(body?.name || "").trim().slice(0, 120);
    const phone = String(body?.phone || "").trim().slice(0, 40);

    if (!name || !phone || phone.replace(/[^0-9+]/g, "").length < 7) {
      return NextResponse.json(
        { error: "Valid name and phone number are required." },
        { status: 400 }
      );
    }

    const record = await addSubmission({
      type,
      name,
      phone,
      email: body.email ? String(body.email).trim().slice(0, 160) : undefined,
      location: body.location ? String(body.location).trim().slice(0, 240) : undefined,
      summary: body.summary
        ? String(body.summary).trim().slice(0, 280)
        : `${type} submission`,
      details: sanitizeDetails(body.details),
    });

    return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save submission." },
      { status: 400 }
    );
  }
}
