import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import {
  getSiteContent,
  resetSiteContent,
  saveSiteContent,
} from "@/lib/contentStore";
import { SiteContent } from "@/lib/siteContentSchema";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const content = await getSiteContent();
  return NextResponse.json(content);
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as Partial<SiteContent>;
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid content payload." }, { status: 400 });
    }
    const saved = await saveSiteContent(body);
    return NextResponse.json(saved);
  } catch {
    return NextResponse.json({ error: "Failed to save site content." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as { action?: string };
    if (body?.action === "reset") {
      const fresh = await resetSiteContent();
      return NextResponse.json(fresh);
    }
    return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Failed to process action." }, { status: 500 });
  }
}
