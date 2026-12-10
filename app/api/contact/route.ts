import { NextResponse } from "next/server";

type ContactPayload = {
  fullName: string;
  email: string;
  businessName?: string;
  websiteType: string;
  budget: string;
  preferredPackage?: string;
  projectDescription: string;
  companyWebsite?: string; // honeypot
  formStartedAt?: number;
};

const WEBSITE_TYPES = [
  "Business website",
  "Landing page",
  "Website redesign",
  "Portfolio",
  "Other",
] as const;

const BUDGETS = [
  "Under $100",
  "$100–$200",
  "$200–$500",
  "$500+",
] as const;

const PACKAGES = ["Starter", "Business", "Premium", "Not sure"] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  const stripped = value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
  return stripped.slice(0, maxLength);
}

function cleanMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  const stripped = value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\r\n/g, "\n")
    .trim();
  return stripped.slice(0, maxLength);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

type RateEntry = { count: number; resetAt: number };
const rateMap = new Map<string, RateEntry>();

function checkRateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = rateMap.get(key);
  if (!entry || now > entry.resetAt) {
    rateMap.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count += 1;
  return true;
}

function pruneRateMap() {
  const now = Date.now();
  if (rateMap.size < 500) return;
  for (const [k, v] of rateMap.entries()) {
    if (now > v.resetAt) rateMap.delete(k);
  }
}

function getClientIp(request: Request): string {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim().slice(0, 100) || "unknown";
  const real = request.headers.get("x-real-ip");
  if (real) return real.trim().slice(0, 100);
  return "unknown";
}

function validate(payload: ContactPayload) {
  const errors: Record<string, string> = {};

  const fullName = cleanString(payload.fullName, 80);
  const email = cleanString(payload.email, 254).toLowerCase();
  const businessName = cleanString(payload.businessName, 100);
  const websiteType = cleanString(payload.websiteType, 60);
  const budget = cleanString(payload.budget, 40);
  const preferredPackage = cleanString(payload.preferredPackage, 40);
  const projectDescription = cleanMultiline(payload.projectDescription, 3000);
  const companyWebsite = cleanString(payload.companyWebsite, 200);
  const formStartedAt =
    typeof payload.formStartedAt === "number" && Number.isFinite(payload.formStartedAt)
      ? payload.formStartedAt
      : 0;

  if (!fullName) errors.fullName = "Please enter your full name.";
  else if (fullName.length < 2) errors.fullName = "Please enter a name that’s at least 2 characters.";
  else if (fullName.length > 80) errors.fullName = "Name is too long.";

  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(email) || email.length > 254) errors.email = "Please enter a valid email address.";

  if (businessName.length > 100) errors.businessName = "Business name is too long.";

  if (!websiteType) errors.websiteType = "Please select a website type.";
  else if (!WEBSITE_TYPES.includes(websiteType as (typeof WEBSITE_TYPES)[number])) errors.websiteType = "Please select a valid website type.";

  if (!budget) errors.budget = "Please select an estimated budget.";
  else if (!BUDGETS.includes(budget as (typeof BUDGETS)[number])) errors.budget = "Please select a valid budget range.";

  if (preferredPackage && !PACKAGES.includes(preferredPackage as (typeof PACKAGES)[number])) {
    errors.preferredPackage = "Please select a valid package.";
  }

  if (!projectDescription) errors.projectDescription = "Please tell us a bit about your project.";
  else if (projectDescription.length < 20) errors.projectDescription = "Please add a little more detail (at least 20 characters).";
  else if (projectDescription.length > 3000) errors.projectDescription = "Project description is too long.";

  return {
    errors,
    data: { fullName, email, businessName, websiteType, budget, preferredPackage, projectDescription, companyWebsite, formStartedAt },
  };
}

async function sendWithResend(args: { to: string; from: string; replyTo: string; subject: string; text: string; html: string; }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not configured");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: args.from, to: [args.to], reply_to: args.replyTo, subject: args.subject, text: args.text, html: args.html }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error("Resend error:", res.status, body.slice(0, 500));
    throw new Error("Email provider rejected the request");
  }
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return NextResponse.json({ ok: false, message: "Invalid request format." }, { status: 415 });
    }

    const raw = await request.json().catch(() => null);
    if (!isRecord(raw)) {
      return NextResponse.json({ ok: false, message: "Invalid request payload." }, { status: 400 });
    }

    const payload = raw as unknown as ContactPayload;
    const { errors, data } = validate(payload);

    // Honeypot: if filled, silently accept to avoid tipping off bots.
    if (data.companyWebsite) {
      return NextResponse.json({ ok: true, message: "Thank you." });
    }

    // Time-based spam check: reject impossibly fast submissions (< 3 seconds).
    if (data.formStartedAt && Date.now() - data.formStartedAt < 3000) {
      return NextResponse.json(
        { ok: false, message: "Please take a moment to complete the form before submitting." },
        { status: 400 }
      );
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ ok: false, message: "Please fix the highlighted fields.", errors }, { status: 400 });
    }

    pruneRateMap();
    const ip = getClientIp(request);
    if (!checkRateLimit(`contact:${ip}`, 5, 10 * 60 * 1000)) {
      return NextResponse.json(
        { ok: false, message: "Too many messages were sent from this connection. Please try again later." },
        { status: 429 }
      );
    }

    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL || "NOVORA Studio <onboarding@resend.dev>";
    const siteName = "NOVORA Studio";

    const subject = `New project inquiry from ${data.fullName}`;
    const text = [
      `New project inquiry — ${siteName}`,
      "",
      `Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Business: ${data.businessName || "(not provided)"}`,
      `Website type: ${data.websiteType}`,
      `Estimated budget: ${data.budget}`,
      `Preferred package: ${data.preferredPackage || "(not selected)"}`,
      "",
      "Project description:",
      data.projectDescription,
      "",
      `Submitted at: ${new Date().toISOString()}`,
    ].join("\n");

    const html = `
      <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#111827;max-width:640px">
        <h2 style="margin:0 0 16px 0;font-size:20px;">New project inquiry — ${escapeHtml(siteName)}</h2>
        <table style="border-collapse:collapse;width:100%;margin-bottom:16px">
          <tr><td style="padding:6px 0;color:#64748B;width:160px">Name</td><td style="padding:6px 0;font-weight:600">${escapeHtml(data.fullName)}</td></tr>
          <tr><td style="padding:6px 0;color:#64748B">Email</td><td style="padding:6px 0"><a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a></td></tr>
          <tr><td style="padding:6px 0;color:#64748B">Business</td><td style="padding:6px 0">${escapeHtml(data.businessName || "(not provided)")}</td></tr>
          <tr><td style="padding:6px 0;color:#64748B">Website type</td><td style="padding:6px 0">${escapeHtml(data.websiteType)}</td></tr>
          <tr><td style="padding:6px 0;color:#64748B">Estimated budget</td><td style="padding:6px 0">${escapeHtml(data.budget)}</td></tr>
          <tr><td style="padding:6px 0;color:#64748B">Preferred package</td><td style="padding:6px 0">${escapeHtml(data.preferredPackage || "(not selected)")}</td></tr>
        </table>
        <div style="margin-top:16px">
          <p style="margin:0 0 8px 0;color:#64748B">Project description</p>
          <div style="white-space:pre-wrap;background:#F8F9FB;border:1px solid #E5E7EB;border-radius:10px;padding:14px">${escapeHtml(data.projectDescription)}</div>
        </div>
        <p style="margin-top:20px;color:#94A3B8;font-size:12px">Submitted at ${escapeHtml(new Date().toISOString())}</p>
      </div>
    `.trim();

    const emailConfigured = Boolean(process.env.RESEND_API_KEY && to);

    if (emailConfigured && to) {
      await sendWithResend({ to, from, replyTo: data.email, subject, text, html });
      return NextResponse.json({ ok: true, message: "Thank you — your inquiry has been sent. We’ll get back to you as soon as possible." });
    }

    console.log("=== NOVORA STUDIO CONTACT (DEV MODE - EMAIL NOT CONFIGURED) ===");
    console.log(text);
    console.log("===============================================================");

    return NextResponse.json({
      ok: true,
      devMode: true,
      message: "Your inquiry was received in development mode. Email delivery is not configured yet, so no message was sent. See .env.example to enable real delivery.",
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { ok: false, message: "Something went wrong while sending your message. Please try again, or email us directly." },
      { status: 500 }
    );
  }
}
