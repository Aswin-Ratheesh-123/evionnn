import { NextRequest, NextResponse } from "next/server";
import { SubmissionType, addSubmission } from "@/lib/contentStore";

const ALLOWED_TYPES: SubmissionType[] = ["partner", "land", "contact", "host_modal"];
const MAX_PAYLOAD_BYTES = 450 * 1024; // 450 KB cap (allows 3 compact JPEG thumbnails)

const submitWindows = new Map<string, { count: number; resetAt: number }>();
const MAX_SUBMISSIONS_PER_WINDOW = 20;
const WINDOW_MS = 10 * 60 * 1000;

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "local";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = submitWindows.get(ip);
  if (!entry || now > entry.resetAt) {
    submitWindows.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_SUBMISSIONS_PER_WINDOW) return true;
  entry.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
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
      details?: Record<string, unknown>;
    };

    const type = body?.type && ALLOWED_TYPES.includes(body.type) ? body.type : "contact";
    const name = String(body?.name || "").trim().slice(0, 120);
    const phone = String(body?.phone || "").trim().slice(0, 40);

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Name and phone number are required." },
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
      details: body.details && typeof body.details === "object" ? body.details : {},
    });

    return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save submission." },
      { status: 500 }
    );
  }
}
