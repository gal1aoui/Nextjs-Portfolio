"use server";

import { headers } from "next/headers";
import { Resend } from "resend";

import { currencyForCountry, isCountryCode } from "@/config/pricing";

const resend = new Resend(process.env.RESEND_API_KEY);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Resend's shared test sender only delivers to the Resend account's own
 * address. Once a domain is verified in Resend, set RESEND_FROM to an
 * address on it (e.g. "Achref Gallaoui <hello@achref-gallaoui.me>").
 */
const FROM =
  process.env.RESEND_FROM ?? "Project inquiry <onboarding@resend.dev>";

export type ProjectInquiry = {
  name: string;
  email: string;
  subject: string;
};

/** What the browser gets back: no provider details, no addresses. */
export type SendResult = { error: null } | { error: { message: string } };

/** The client's region from their connection, for invoicing in its currency. */
async function regionLine() {
  const country = (await headers()).get("x-vercel-ip-country")?.toUpperCase();

  if (!country || !isCountryCode(country)) return "";

  let region = country;

  try {
    region =
      new Intl.DisplayNames(["en"], { type: "region" }).of(country) ?? country;
  } catch {
    // Keep the ISO code.
  }

  const currency = currencyForCountry(country) ?? "EUR (default)";

  return `<p style="color:#6b7280;font-size:12px">Detected region: ${region} (${country}). Invoice currency: ${currency}.</p>`;
}

export const sendEmail = async (
  inquiry: ProjectInquiry,
  description: string,
): Promise<SendResult> => {
  const name = inquiry.name.trim().slice(0, 120);
  const email = inquiry.email.trim();
  const subject = inquiry.subject.trim().slice(0, 200);

  if (!name || !subject || !EMAIL_PATTERN.test(email) || !description.trim()) {
    return { error: { message: "invalid_inquiry" } };
  }

  try {
    const { error } = await resend.emails.send({
      from: FROM,
      to: process.env.CONTACT_EMAIL ?? "achref.gallaoui.dev@gmail.com",
      // Replying from the inbox goes straight to the client.
      replyTo: `${name.replace(/[<>"]/g, "")} <${email}>`,
      subject,
      html: `${description}${await regionLine()}`,
    });

    if (error) {
      // Visible in the Vercel function logs, never sent to the visitor.
      // eslint-disable-next-line no-console
      console.error("Resend rejected an inquiry:", error.name, error.message);

      return { error: { message: "send_failed" } };
    }

    return { error: null };
  } catch (cause) {
    // eslint-disable-next-line no-console
    console.error("Resend request failed:", cause);

    return { error: { message: "send_failed" } };
  }
};
