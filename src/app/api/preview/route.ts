import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { createPreviewSession, previewCookies } from "../../lib/preview";

const MAX_TICKET_AGE_SECONDS = 60;

function verifyTicket(ticket: string) {
  const secret = process.env.PREVIEW_SHARED_SECRET;
  if (!secret) return null;

  const [encodedPayload, signature, ...extra] = ticket.split(".");
  if (!encodedPayload || !signature || extra.length || !/^[a-f0-9]{64}$/i.test(signature)) {
    return null;
  }

  const expected = createHmac("sha256", secret).update(encodedPayload).digest();
  const received = Buffer.from(signature, "hex");
  if (received.length !== expected.length || !timingSafeEqual(received, expected)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8"));
    const now = Math.floor(Date.now() / 1000);
    const issuedAt = Number(payload.iat);
    const expiresAt = Number(payload.exp);

    if (
      !/^\d+$/.test(String(payload.id)) ||
      !["page", "work"].includes(payload.type) ||
      !Number.isInteger(Number(payload.sub)) ||
      !Number.isInteger(issuedAt) ||
      !Number.isInteger(expiresAt) ||
      issuedAt > now + 10 ||
      expiresAt <= now ||
      expiresAt - issuedAt > MAX_TICKET_AGE_SECONDS
    ) {
      return null;
    }

    return payload as {
      id: string | number;
      type: "page" | "work";
      slug: string;
      sub: number;
    };
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  if (
    !process.env.NEXT_PUBLIC_WORDPRESS_API_URL ||
    !process.env.WORDPRESS_AUTH_REFRESH_TOKEN ||
    !process.env.PREVIEW_SHARED_SECRET
  ) {
    return NextResponse.json({ error: "Preview server credentials are not configured" }, { status: 503 });
  }

  let ticket: string;

  try {
    const contentType = request.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      const body = await request.json();
      ticket = typeof body.ticket === "string" ? body.ticket : "";
    } else {
      const body = await request.formData();
      ticket = String(body.get("ticket") || "");
    }
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (!ticket || ticket.length > 4096) {
    return NextResponse.json({ error: "Invalid preview request" }, { status: 400 });
  }

  const payload = verifyTicket(ticket);
  if (!payload || typeof payload.slug !== "string") {
    return NextResponse.json({ error: "Preview ticket is invalid or expired" }, { status: 403 });
  }

  const targetId = String(payload.id);
  const session = createPreviewSession({
    id: targetId,
    type: payload.type,
    slug: payload.slug,
    sub: Number(payload.sub),
  });
  const destination = `/preview/${payload.type}/${targetId}`;
  const response = NextResponse.redirect(new URL(destination, request.url), { status: 303 });

  response.cookies.set(previewCookies.session, session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    maxAge: previewCookies.maxAge,
    path: "/preview",
  });

  return response;
}