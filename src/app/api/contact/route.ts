import { NextResponse } from "next/server";
import { createInquiry } from "@/lib/db";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Simple in-memory rate limit: 5 messages per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Optional email notification. Sends through Resend only when RESEND_API_KEY is set.
// The inquiry is always saved to the database, so the form works without this.
async function notifyByEmail(inquiry: {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const from = process.env.CONTACT_FROM_EMAIL || "Infragle Website <onboarding@resend.dev>";
  const rows: [string, string][] = [
    ["Name", inquiry.name],
    ["Email", inquiry.email],
    ["Company", inquiry.company || "—"],
    ["Service", inquiry.service || "—"],
    ["Budget", inquiry.budget || "—"],
    ["Timeline", inquiry.timeline || "—"],
    ["Description", inquiry.message],
  ];
  const html = `<h2>New project inquiry</h2>${rows
    .map(([k, v]) => `<p><strong>${k}:</strong> ${escapeHtml(v).replace(/\n/g, "<br/>")}</p>`)
    .join("")}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: inquiry.email,
        subject: `New project inquiry — ${inquiry.name}${inquiry.company ? ` (${inquiry.company})` : ""}`,
        html,
      }),
    });
    if (!res.ok) {
      console.error("Email notification failed:", res.status, await res.text());
    }
  } catch (err) {
    console.error("Email notification failed:", err);
  }
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many messages. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = clean(body.name, 80);
  const email = clean(body.email, 120);
  const company = clean(body.company, 100);
  const service = clean(body.service, 80);
  const budget = clean(body.budget, 40);
  const timeline = clean(body.timeline, 60);
  const message = clean(body.message, 4000);

  if (name.length < 2) {
    return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid business email." }, { status: 400 });
  }
  if (message.length < 10) {
    return NextResponse.json(
      { error: "Please write a few more details about your project." },
      { status: 400 }
    );
  }

  try {
    const id = await createInquiry({ name, email, company, service, budget, timeline, message });
    await notifyByEmail({ name, email, company, service, budget, timeline, message });
    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch (err) {
    console.error("Failed to save inquiry:", err);
    return NextResponse.json(
      { error: "Could not save your message right now. Please try again." },
      { status: 500 }
    );
  }
}
