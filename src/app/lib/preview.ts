import { cookies, draftMode } from "next/headers";

const PREVIEW_TARGET_COOKIE = "wp-preview-target";

export async function getPreviewContext() {
  const draft = await draftMode();
  if (!draft.isEnabled) return null;

  const cookieStore = await cookies();
  const target = cookieStore.get(PREVIEW_TARGET_COOKIE)?.value;
  const [targetType, targetId] = target?.split(":") || [];

  if (!["page", "work"].includes(targetType) || !/^\d+$/.test(targetId || "")) {
    return null;
  }

  return { targetType, targetId };
}

export const previewCookies = {
  target: PREVIEW_TARGET_COOKIE,
};