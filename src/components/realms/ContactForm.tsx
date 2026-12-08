"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, AlertCircle, Mail, Copy, Check } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { ThorgalButton } from "@/components/ui/ThorgalButton";

const formSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters."),
  email: z.string().trim().email("Please enter a valid email address."),
  realmInterest: z.enum([
    "backend-architecture",
    "automation-pipelines",
    "ai-systems",
    "creative-direction",
    "full-product",
  ]),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters about your project."),
});

type ContactFormValues = z.infer<typeof formSchema>;

export function ContactForm() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "fallback" | "error";
    reference?: string;
    message?: string;
    recipient?: string;
    mailtoUrl?: string;
  }>({ type: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      realmInterest: "full-product",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus({ type: "idle" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setStatus({
          type: "error",
          message:
            data.error || "Unable to send dispatch. Please verify all fields.",
          recipient: data.recipient || PROFILE.email,
          mailtoUrl: data.mailtoUrl,
        });
        return;
      }

      if (data.delivered) {
        setStatus({
          type: "success",
          reference: data.reference,
          recipient: data.recipient || PROFILE.email,
          message: `Your dispatch has been sent to ${data.recipient || PROFILE.email}.`,
        });
      } else {
        setStatus({
          type: "fallback",
          reference: data.reference,
          recipient: data.recipient || PROFILE.email,
          mailtoUrl: data.mailtoUrl,
          message: `Dispatch prepared for ${data.recipient || PROFILE.email}. Direct server mail transport is not configured on this environment yet — use the button below to complete delivery in your email app.`,
        });
      }
      reset();
    } catch {
      setStatus({
        type: "error",
        message: `Network error while sending dispatch. Please email ${PROFILE.email} directly.`,
        recipient: PROFILE.email,
      });
    }
  };

  const handleCopyEmail = async (addr: string) => {
    try {
      await navigator.clipboard.writeText(addr);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6 border border-[#22201d]/15 bg-white/65 p-5 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#22201d]/12 pb-3 font-mono text-[11px] text-[#474747]">
        <span className="flex items-center gap-2 tracking-[0.12em] uppercase">
          <Mail className="h-3.5 w-3.5 text-[#b8a88a]" />
          Direct Dispatch Destination
        </span>
        <a
          href={`mailto:${PROFILE.email}`}
          className="font-bold text-[#22201d] underline-offset-4 hover:underline"
        >
          {PROFILE.email}
        </a>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-xs font-bold tracking-[0.16em] text-[#22201d] uppercase"
          >
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            {...register("name")}
            placeholder="Your name"
            className="mt-2 w-full border border-[#22201d]/20 bg-white px-4 py-3 text-base text-[#22201d] placeholder:text-[#8c8b89] focus:border-[#22201d] focus:outline-none sm:text-sm"
          />
          {errors.name && (
            <p className="mt-1.5 text-xs font-semibold text-[#9e3f1b]">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-xs font-bold tracking-[0.16em] text-[#22201d] uppercase"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            {...register("email")}
            placeholder="you@company.com"
            className="mt-2 w-full border border-[#22201d]/20 bg-white px-4 py-3 text-base text-[#22201d] placeholder:text-[#8c8b89] focus:border-[#22201d] focus:outline-none sm:text-sm"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-semibold text-[#9e3f1b]">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-realm"
          className="block font-mono text-xs font-bold tracking-[0.16em] text-[#22201d] uppercase"
        >
          Primary Discipline
        </label>
        <select
          id="contact-realm"
          {...register("realmInterest")}
          className="mt-2 w-full border border-[#22201d]/20 bg-white px-4 py-3 text-base text-[#22201d] focus:border-[#22201d] focus:outline-none sm:text-sm"
        >
          <option value="full-product">Full-Stack Product Architecture</option>
          <option value="backend-architecture">
            Backend Systems &amp; APIs (The Bastion)
          </option>
          <option value="automation-pipelines">
            Automation &amp; Workflows (Sanctuary)
          </option>
          <option value="ai-systems">AI Engineering &amp; Tooling (Archives)</option>
          <option value="creative-direction">
            Creative Direction &amp; WebGL (Wilds)
          </option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono text-xs font-bold tracking-[0.16em] text-[#22201d] uppercase"
        >
          Project Brief
        </label>
        <textarea
          id="contact-message"
          rows={4}
          {...register("message")}
          placeholder="Describe what you are building, timeline, and goals..."
          className="mt-2 w-full border border-[#22201d]/20 bg-white px-4 py-3 text-base text-[#22201d] placeholder:text-[#8c8b89] focus:border-[#22201d] focus:outline-none sm:text-sm"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs font-semibold text-[#9e3f1b]">
            {errors.message.message}
          </p>
        )}
      </div>

      {status.type === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 border border-[#264642]/40 bg-[#264642]/10 p-4 text-sm text-[#22201d]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#264642]" />
          <div>
            <p className="font-semibold">{status.message}</p>
            {status.reference && (
              <p className="mt-1 font-mono text-xs text-[#474747]">
                Dispatch Reference: {status.reference}
              </p>
            )}
          </div>
        </div>
      )}

      {status.type === "fallback" && (
        <div
          role="status"
          className="space-y-3 border border-[#b8a88a]/70 bg-[#b8a88a]/15 p-4 text-sm text-[#22201d]"
        >
          <div className="flex items-start gap-3">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#8B6830]" />
            <div>
              <p className="font-semibold">{status.message}</p>
              {status.reference && (
                <p className="mt-1 font-mono text-xs text-[#474747]">
                  Dispatch Reference: {status.reference}
                </p>
              )}
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5 pl-8">
            {status.mailtoUrl && (
              <a
                href={status.mailtoUrl}
                className="inline-flex min-h-[40px] items-center gap-2 border border-[#22201d] bg-[#22201d] px-4 py-2 font-mono text-xs font-bold tracking-[0.12em] text-[#efeeed] uppercase transition hover:bg-black"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Send via Email App</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => handleCopyEmail(status.recipient || PROFILE.email)}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 border border-[#22201d]/25 bg-white px-4 py-2 font-mono text-xs font-bold tracking-[0.12em] text-[#22201d] uppercase transition hover:border-[#22201d]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#264642]" />
                  <span>Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy {status.recipient || PROFILE.email}</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {status.type === "error" && (
        <div
          role="alert"
          className="space-y-2 border border-[#9e3f1b]/40 bg-[#9e3f1b]/10 p-4 text-sm text-[#22201d]"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#9e3f1b]" />
            <p>{status.message}</p>
          </div>
          {status.mailtoUrl && (
            <div className="pl-8">
              <a
                href={status.mailtoUrl}
                className="inline-flex min-h-[38px] items-center gap-2 border border-[#22201d]/25 bg-white px-3.5 py-1.5 font-mono text-xs font-bold text-[#22201d] uppercase hover:border-[#22201d]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Open Email App ({status.recipient || PROFILE.email})</span>
              </a>
            </div>
          )}
        </div>
      )}

      <div className="pt-2">
        <ThorgalButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending Dispatch..." : "Send Dispatch"}
        </ThorgalButton>
      </div>
    </form>
  );
}
