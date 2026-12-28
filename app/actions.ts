"use server";

import { headers } from "next/headers";
import { type EnquiryErrors, parseEnquiry } from "@/lib/enquiry";
import { sendEnquiry } from "@/lib/mailer";
import { site } from "@/lib/site";

export interface EnquiryState {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: EnquiryErrors;
}

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
// Per server instance only: this slows down simple abuse, it isn't a hard limit.
const recentSends = new Map<string, number[]>();

function isRateLimited(client: string) {
  const cutoff = Date.now() - WINDOW_MS;
  for (const [key, times] of recentSends) {
    if (times.every((time) => time < cutoff)) recentSends.delete(key);
  }
  const times = (recentSends.get(client) ?? []).filter((t) => t >= cutoff);
  if (times.length >= MAX_PER_WINDOW) return true;
  recentSends.set(client, [...times, Date.now()]);
  return false;
}

export async function submitEnquiry(
  _previous: EnquiryState,
  form: FormData,
): Promise<EnquiryState> {
  // Honeypot: people never see this field, so only bots fill it in.
  if (form.get("website")) return { status: "sent" };

  const result = await parseEnquiry(form);
  if ("errors" in result) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      errors: result.errors,
    };
  }

  const forwardedFor = (await headers()).get("x-forwarded-for");
  if (isRateLimited(forwardedFor?.split(",")[0].trim() || "unknown")) {
    return {
      status: "error",
      message: `You've sent several messages already. Please try again in 10 minutes, or email ${site.email}.`,
    };
  }

  try {
    await sendEnquiry(result.enquiry);
    return { status: "sent" };
  } catch (error) {
    console.error("Enquiry could not be sent:", error);
    return {
      status: "error",
      message: `We couldn't send your message. Please email ${site.email} or call ${site.phone.label}.`,
    };
  }
}
