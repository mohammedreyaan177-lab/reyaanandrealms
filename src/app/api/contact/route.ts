import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { PROFILE } from "@/data/profile";

const REALM_LABELS: Record<string, string> = {
  "full-product": "Full-Stack Product Architecture",
  "backend-architecture": "Backend Systems & APIs (The Bastion)",
  "automation-pipelines": "Automation & Workflows (Sanctuary)",
  "ai-systems": "AI Engineering & Tooling (Archives)",
  "creative-direction": "Creative Direction & WebGL (Wilds)",
};

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Valid email address is required"),
  realmInterest: z.enum([
    "backend-architecture",
    "automation-pipelines",
    "ai-systems",
    "creative-direction",
    "full-product",
  ]),
  message: z.string().trim().min(10, "Message must be at least 10 characters"),
});

function buildMailtoUrl(params: {
  recipient: string;
  name: string;
  email: string;
  realmLabel: string;
  message: string;
  reference: string;
}) {
  const subject = `[Portfolio Dispatch ${params.reference}] ${params.realmLabel} — ${params.name}`;
  const body = [
    `Reference: ${params.reference}`,
    `From: ${params.name} (${params.email})`,
    `Primary Discipline: ${params.realmLabel}`,
    "",
    params.message,
  ].join("\n");

  return `mailto:${encodeURIComponent(params.recipient)}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, realmInterest, message } = parsed.data;
    const recipient = process.env.CONTACT_TO_EMAIL?.trim() || PROFILE.email;
    const reference = `GW-${Date.now().toString(36).toUpperCase()}`;
    const receivedAt = new Date().toISOString();
    const realmLabel = REALM_LABELS[realmInterest] ?? realmInterest;
    const mailtoUrl = buildMailtoUrl({
      recipient,
      name,
      email,
      realmLabel,
      message,
      reference,
    });

    const subject = `New Gateway Dispatch (${reference}): ${realmLabel} — ${name}`;
    const plainText = [
      `New portfolio dispatch received from reyaan.me Gateway`,
      ``,
      `Reference: ${reference}`,
      `Received At: ${receivedAt}`,
      `Name: ${name}`,
      `Sender Email: ${email}`,
      `Discipline: ${realmLabel}`,
      ``,
      `Message:`,
      message,
    ].join("\n");

    const resendKey = process.env.RESEND_API_KEY?.trim();
    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.CONTACT_FROM_EMAIL?.trim() ||
            "Portfolio Gateway <onboarding@resend.dev>",
          to: [recipient],
          reply_to: email,
          subject,
          text: plainText,
        }),
      });

      if (!resendRes.ok) {
        const errBody = await resendRes.text();
        console.error("[gateway/contact] Resend API failure:", errBody);
        return NextResponse.json(
          {
            ok: false,
            error: `Email delivery service returned an error. Please email ${recipient} directly.`,
            recipient,
            mailtoUrl,
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          delivered: true,
          deliveryMode: "resend",
          recipient,
          receivedAt,
          reference,
        },
        { status: 200 }
      );
    }

    const smtpUser =
      process.env.SMTP_USER?.trim() || process.env.GMAIL_USER?.trim();
    const smtpPass =
      process.env.SMTP_PASS?.trim() || process.env.GMAIL_APP_PASSWORD?.trim();
    const smtpHost = process.env.SMTP_HOST?.trim();

    if (smtpUser && smtpPass) {
      try {
        const transporter = smtpHost
          ? nodemailer.createTransport({
              host: smtpHost,
              port: Number(process.env.SMTP_PORT || 465),
              secure: Number(process.env.SMTP_PORT || 465) === 465,
              auth: { user: smtpUser, pass: smtpPass },
            })
          : nodemailer.createTransport({
              service: "gmail",
              auth: { user: smtpUser, pass: smtpPass },
            });

        await transporter.sendMail({
          from: `"${name} via reyaan.me" <${smtpUser}>`,
          to: recipient,
          replyTo: email,
          subject,
          text: plainText,
        });

        return NextResponse.json(
          {
            ok: true,
            delivered: true,
            deliveryMode: "smtp",
            recipient,
            receivedAt,
            reference,
          },
          { status: 200 }
        );
      } catch (smtpError) {
        console.error("[gateway/contact] SMTP delivery failure:", smtpError);
        return NextResponse.json(
          {
            ok: false,
            error: `Gmail SMTP delivery failed. Please email ${recipient} directly.`,
            recipient,
            mailtoUrl,
          },
          { status: 502 }
        );
      }
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reference,
          receivedAt,
          recipient,
          name,
          email,
          realmInterest,
          realmLabel,
          message,
        }),
      });

      if (!hookRes.ok) {
        console.error(
          "[gateway/contact] Webhook delivery failure:",
          hookRes.status
        );
        return NextResponse.json(
          {
            ok: false,
            error: `Automation webhook delivery failed. Please email ${recipient} directly.`,
            recipient,
            mailtoUrl,
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          delivered: true,
          deliveryMode: "webhook",
          recipient,
          receivedAt,
          reference,
        },
        { status: 200 }
      );
    }

    // Honest fallback when neither Gmail SMTP, Resend API key, nor a forwarding webhook is configured on the host.
    return NextResponse.json(
      {
        ok: true,
        delivered: false,
        deliveryMode: "mailto-fallback",
        recipient,
        receivedAt,
        reference,
        mailtoUrl,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload" },
      { status: 400 }
    );
  }
}
