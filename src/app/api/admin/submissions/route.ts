import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import {
  SubmissionStatus,
  deleteSubmission,
  getSubmissions,
  updateSubmission,
} from "@/lib/contentStore";

const ALLOWED_STATUSES: SubmissionStatus[] = [
  "new",
  "contacted",
  "qualified",
  "archived",
];

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const submissions = await getSubmissions();
  return NextResponse.json({ submissions });
}

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      id?: string;
      status?: SubmissionStatus;
      notes?: string;
    };
    if (!body?.id) {
      return NextResponse.json({ error: "Missing submission id." }, { status: 400 });
    }
    const patch: { status?: SubmissionStatus; notes?: string } = {};
    if (body.status && ALLOWED_STATUSES.includes(body.status)) {
      patch.status = body.status;
    }
    if (typeof body.notes === "string") {
      patch.notes = body.notes;
    }
    const updated = await updateSubmission(body.id, patch);
    if (!updated) {
      return NextResponse.json({ error: "Submission not found." }, { status: 404 });
    }
    return NextResponse.json({ submission: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update submission." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing submission id." }, { status: 400 });
  }
  const deleted = await deleteSubmission(id);
  if (!deleted) {
    return NextResponse.json({ error: "Submission not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
