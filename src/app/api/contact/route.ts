import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
  website?: string;
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestLog = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

function isRateLimited(ip: string, now: number): { limited: boolean; retryAfterSeconds: number } {
  const history = (requestLog.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (history.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = history[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000)
    );
    requestLog.set(ip, history);
    return { limited: true, retryAfterSeconds };
  }
  history.push(now);
  requestLog.set(ip, history);
  return { limited: false, retryAfterSeconds: 0 };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot trap: silently accept and ignore bot submissions
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        {
          ok: true,
          message: "Thanks for reaching out. Your message has been received.",
        },
        { status: 200 }
      );
    }

    const now = Date.now();
    const ip = getClientIp(request);
    const rate = isRateLimited(ip, now);
    if (rate.limited) {
      return NextResponse.json(
        { error: "Too many messages sent. Please wait a few minutes and try again." },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are all required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // Stub endpoint: connect Resend, Nodemailer, or Formspree here before going live.
    return NextResponse.json(
      {
        ok: true,
        message: `Thanks, ${name}. Your message has been received.`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
