import { NextResponse } from "next/server";

interface ContactPayload {
  requestType?: "message" | "call_request";
  name?: string;
  email?: string;
  message?: string;
  preferredDate?: string;
  preferredTime?: string;
  callerPhone?: string;
  website?: string;
}

const TARGET_EMAIL = "shashankguptap09@gmail.com";
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;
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

    // Honeypot trap
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        {
          ok: true,
          deliveredVia: "honeypot",
          message: "Thanks for reaching out. Your request has been received.",
        },
        { status: 200 }
      );
    }

    const now = Date.now();
    const ip = getClientIp(request);
    if (process.env.NODE_ENV === "production") {
      const rate = isRateLimited(ip, now);
      if (rate.limited) {
        return NextResponse.json(
          { error: "Too many requests sent. Please wait a few minutes and try again." },
          {
            status: 429,
            headers: { "Retry-After": String(rate.retryAfterSeconds) },
          }
        );
      }
    }

    const isCallRequest = body.requestType === "call_request";
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";
    const preferredDate = body.preferredDate?.trim() ?? "";
    const preferredTime = body.preferredTime?.trim() ?? "";
    const callerPhone = body.callerPhone?.trim() ?? "";

    if (!name || !email) {
      return NextResponse.json(
        { error: "Please provide your name and email address." },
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

    if (isCallRequest) {
      if (!preferredDate || !preferredTime) {
        return NextResponse.json(
          { error: "Please select both a preferred date and time for the call." },
          { status: 400 }
        );
      }
    } else if (!message) {
      return NextResponse.json(
        { error: "Please include a message before sending." },
        { status: 400 }
      );
    }

    const subject = isCallRequest
      ? `Call Request from ${name} (${preferredDate} · ${preferredTime} IST)`
      : `Portfolio Inquiry from ${name}`;

    const textBody = isCallRequest
      ? [
          `New Call Request from your portfolio:`,
          ``,
          `Name: ${name}`,
          `Reply-to Email: ${email}`,
          callerPhone ? `Caller Phone: ${callerPhone}` : null,
          `Preferred Date: ${preferredDate}`,
          `Preferred Time: ${preferredTime} IST`,
          message ? `Topic / Notes: ${message}` : null,
        ]
          .filter((line): line is string => line !== null)
          .join("\n")
      : `Name: ${name}\nReply-to Email: ${email}\n\nMessage:\n${message}`;

    // 1. Resend email delivery (when RESEND_API_KEY is configured)
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: [TARGET_EMAIL],
          reply_to: email,
          subject,
          text: textBody,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          { error: "Email delivery failed. Please use the Email app option." },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          deliveredVia: "resend",
          message: isCallRequest
            ? `Call request sent to ${TARGET_EMAIL} for ${preferredDate} at ${preferredTime} IST.`
            : `Thanks, ${name}. Your message has been emailed to ${TARGET_EMAIL}.`,
        },
        { status: 200 }
      );
    }

    // 2. Server-side Formspree forwarding (when FORMSPREE_ENDPOINT is configured)
    const formspreeUrl =
      process.env.FORMSPREE_ENDPOINT || process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
    if (formspreeUrl) {
      const fsRes = await fetch(formspreeUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message: textBody,
        }),
      });

      if (!fsRes.ok) {
        return NextResponse.json(
          { error: "Failed to forward submission. Please try again." },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          deliveredVia: "formspree",
          message: isCallRequest
            ? `Call request sent for ${preferredDate} at ${preferredTime} IST.`
            : `Thanks, ${name}. Your message has been sent.`,
        },
        { status: 200 }
      );
    }

    // 3. Fallback when no email provider key is configured yet: return mailto link
    const mailtoUrl = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(textBody)}`;
    return NextResponse.json(
      {
        ok: true,
        deliveredVia: "mailto_fallback",
        mailtoUrl,
        message: isCallRequest
          ? `Call details prepared for ${preferredDate} at ${preferredTime} IST. Click "Open in Email App" below to send directly to ${TARGET_EMAIL} (or add RESEND_API_KEY / NEXT_PUBLIC_FORMSPREE_ENDPOINT for automatic inbox delivery).`
          : `Message validated. Click "Open in Email App" or add RESEND_API_KEY / NEXT_PUBLIC_FORMSPREE_ENDPOINT in .env.local for automatic inbox delivery.`,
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
