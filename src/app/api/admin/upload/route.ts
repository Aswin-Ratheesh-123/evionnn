import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const IMAGES_DIR = path.join(process.cwd(), "public", "images");
const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
const ALLOWED_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp"]);
const LISTABLE_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp", ".svg"]);

function detectImageType(buf: Buffer): ".png" | ".jpg" | ".webp" | null {
  if (buf.length < 12) return null;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return ".png";
  }
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return ".jpg";
  }
  // WEBP: "RIFF" .... "WEBP"
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return ".webp";
  }
  return null;
}

async function listImagesInDir(dir: string, prefix: string): Promise<string[]> {
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    return entries
      .filter((e) => e.isFile() && LISTABLE_EXTS.has(path.extname(e.name).toLowerCase()))
      .map((e) => `${prefix}/${e.name}`)
      .sort();
  } catch {
    return [];
  }
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [uploads, images] = await Promise.all([
    listImagesInDir(UPLOAD_DIR, "/uploads"),
    listImagesInDir(IMAGES_DIR, "/images"),
  ]);

  return NextResponse.json({
    uploads,
    images,
  });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }
    if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { error: "Image must be between 1 byte and 8 MB." },
        { status: 400 }
      );
    }

    const rawExt = path.extname(file.name).toLowerCase();
    if (!ALLOWED_EXTS.has(rawExt)) {
      return NextResponse.json(
        { error: "Only PNG, JPG, JPEG, and WEBP raster images are allowed." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const detectedExt = detectImageType(buffer);
    if (!detectedExt) {
      return NextResponse.json(
        { error: "File signature does not match a valid PNG, JPEG, or WEBP image." },
        { status: 400 }
      );
    }

    const base = path
      .basename(file.name, rawExt)
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 48);
    const filename = `${base || "evion-asset"}-${Date.now()}${detectedExt}`;

    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    await fs.writeFile(path.join(UPLOAD_DIR, filename), buffer);

    return NextResponse.json({
      url: `/uploads/${filename}`,
      filename,
    });
  } catch {
    return NextResponse.json({ error: "Upload failed." }, { status: 500 });
  }
}
