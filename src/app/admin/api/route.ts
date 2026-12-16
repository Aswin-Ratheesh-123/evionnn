import { NextRequest, NextResponse } from "next/server";
import {
  clearAdminSessionCookie,
  getAdminSession,
  revokeAllAdminSessions,
  setAdminSessionCookie,
  updateAdminCredentials,
  verifyAdminCredentials,
} from "@/lib/adminAuth";

// Strict per-IP rate limiting for admin login attempts
const failedLogins = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

function isHttpsRequest(req: NextRequest): boolean {
  const proto = req.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0].trim() === "https";
  return req.nextUrl.protocol === "https:";
}

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "local";
}

function getRemainingLockSeconds(ip: string): number {
  const entry = failedLogins.get(ip);
  if (!entry) return 0;
  const now = Date.now();
  if (now > entry.resetAt) {
    failedLogins.delete(ip);
    return 0;
  }
  if (entry.count < MAX_ATTEMPTS) return 0;
  return Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
}

function recordFailure(ip: string): void {
  const now = Date.now();
  const entry = failedLogins.get(ip);
  if (!entry || now > entry.resetAt) {
    failedLogins.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 200 });
  }
  return NextResponse.json({
    authenticated: true,
    username: session.username,
    expiresAt: session.exp,
  });
}

export async function POST(req: NextRequest) {
  let body: { username?: string; password?: string; action?: string };
  try {
    body = (await req.json()) as { username?: string; password?: string; action?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  if (body.action === "logout") {
    await clearAdminSessionCookie();
    return NextResponse.json({ authenticated: false });
  }

  if (body.action === "revoke_all") {
    const ok = await revokeAllAdminSessions();
    if (!ok) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }
    await clearAdminSessionCookie();
    return NextResponse.json({ authenticated: false, revokedAll: true });
  }

  const ip = getClientIp(req);
  const lockSeconds = getRemainingLockSeconds(ip);
  if (lockSeconds > 0) {
    return NextResponse.json(
      { error: `Too many failed login attempts. Try again in ${Math.ceil(lockSeconds / 60)} min.` },
      {
        status: 429,
        headers: {
          "Retry-After": String(lockSeconds),
        },
      }
    );
  }

  const username = typeof body.username === "string" ? body.username : "";
  const password = typeof body.password === "string" ? body.password : "";

  const result = await verifyAdminCredentials(username, password);
  if (result.misconfigured) {
    return NextResponse.json(
      { error: "Admin credentials are not configured on the server." },
      { status: 500 }
    );
  }
  if (!result.valid || !result.username) {
    recordFailure(ip);
    return NextResponse.json(
      { error: "Invalid admin username or password." },
      { status: 401 }
    );
  }

  failedLogins.delete(ip);
  await setAdminSessionCookie(result.username, isHttpsRequest(req));
  return NextResponse.json({
    authenticated: true,
    username: result.username,
  });
}

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body: {
    currentPassword?: string;
    nextUsername?: string;
    nextPassword?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const result = await updateAdminCredentials(
    body.currentPassword || "",
    body.nextUsername || session.username,
    body.nextPassword || ""
  );

  if (!result.ok || !result.username) {
    return NextResponse.json(
      { error: result.error || "Failed to update credentials." },
      { status: 400 }
    );
  }

  await setAdminSessionCookie(result.username, isHttpsRequest(req));
  return NextResponse.json({ ok: true, username: result.username });
}

export async function DELETE() {
  await clearAdminSessionCookie();
  return NextResponse.json({ authenticated: false });
}
