import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const PREVIEW_SESSION_SECONDS = 300;
const PREVIEW_SESSION_COOKIE = "wp-preview-session";

function encodePayload(payload: Record<string, string | number>) {
  return Buffer.from(JSON.stringify(payload)).toString("base64url");
}

function signPayload(encodedPayload: string, secret: string) {
  return createHmac("sha256", secret).update(encodedPayload).digest("hex");
}

export function createPreviewSession(payload: {
  id: string;
  type: "page" | "work";
  slug: string;
  sub: number;
}) {
  const secret = process.env.PREVIEW_SHARED_SECRET;
  if (!secret) throw new Error("Preview signing secret is not configured");

  const now = Math.floor(Date.now() / 1000);
  const encodedPayload = encodePayload({
    ...payload,
    iat: now,
    exp: now + PREVIEW_SESSION_SECONDS,
  });

  return `${encodedPayload}.${signPayload(encodedPayload, secret)}`;
}

export async function getPreviewContext(expectedType: string, expectedId: string) {
  const secret = process.env.PREVIEW_SHARED_SECRET;
  if (!secret) return null;

  const cookieStore = await cookies();
  const session = cookieStore.get(PREVIEW_SESSION_COOKIE)?.value;
  const [encodedPayload, signature, ...extra] = session?.split(".") || [];

  if (!encodedPayload || !signature || extra.length || !/^[a-f0-9]{64}$/i.test(signature)) {
    return null;
  }

  const expectedSignature = Buffer.from(signPayload(encodedPayload, secret), "hex");
  const receivedSignature = Buffer.from(signature, "hex");
  if (
    receivedSignature.length !== expectedSignature.length ||
    !timingSafeEqual(receivedSignature, expectedSignature)
  ) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8"));
    const now = Math.floor(Date.now() / 1000);
    const issuedAt = Number(payload.iat);
    const expiresAt = Number(payload.exp);

    if (
      !["page", "work"].includes(payload.type) ||
      !/^\d+$/.test(String(payload.id)) ||
      payload.type !== expectedType ||
      String(payload.id) !== expectedId ||
      !Number.isInteger(Number(payload.sub)) ||
      !Number.isInteger(issuedAt) ||
      !Number.isInteger(expiresAt) ||
      issuedAt > now + 10 ||
      expiresAt <= now ||
      expiresAt - issuedAt > PREVIEW_SESSION_SECONDS
    ) {
      return null;
    }

    return payload as { id: string; type: "page" | "work"; slug: string; sub: number };
  } catch {
    return null;
  }
}

export const previewCookies = {
  session: PREVIEW_SESSION_COOKIE,
  maxAge: PREVIEW_SESSION_SECONDS,
};