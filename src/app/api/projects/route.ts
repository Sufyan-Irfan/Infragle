import { NextResponse } from "next/server";
import { getProjects } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json({ projects: await getProjects() });
  } catch (err) {
    console.error("Failed to load projects:", err);
    return NextResponse.json({ error: "Could not load projects." }, { status: 500 });
  }
}
