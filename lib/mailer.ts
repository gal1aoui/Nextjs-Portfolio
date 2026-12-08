"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ProjectInquiry = {
  name: string;
  email: string;
  subject: string;
};

export const sendEmail = async (
  inquiry: ProjectInquiry,
  description: string,
) => {
  const name = inquiry.name.trim().slice(0, 120);
  const email = inquiry.email.trim();
  const subject = inquiry.subject.trim().slice(0, 200);

  if (!name || !subject || !EMAIL_PATTERN.test(email) || !description.trim()) {
    return { data: null, error: { message: "Invalid inquiry" } };
  }

  const response = await resend.emails.send({
    from: "Project inquiry <onboarding@resend.dev>",
    to: process.env.CONTACT_EMAIL ?? "achref.gallaoui.dev@gmail.com",
    // Replying from the inbox goes straight to the client.
    replyTo: `${name.replace(/[<>"]/g, "")} <${email}>`,
    subject,
    html: description,
  });

  return response;
};
