"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function submitContact(formData: FormData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  if (!name || !email || !message) {
    return { error: "Missing required fields" };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: "Botify.AI <onboarding@resend.dev>", // Must use a domain you own / Resend's test domain
      to: ["botify.ai.auto@gmail.com"],
      replyTo: email as string, // This allows you to hit "Reply" in your inbox to email the user
      subject: `New Project Inquiry from ${name}`,
      text: `
Name: ${name}
Email: ${email}

Project Scope:
${message}
      `,
    });

    if (error) {
      console.error("Resend Error Object:", error);
      return { error: error.message };
    }

    return { success: true, data };
  } catch (error: any) {
    console.error("Resend Error:", error);
    return { error: error.message || "Failed to send message" };
  }
}
