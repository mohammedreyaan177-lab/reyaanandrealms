"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, AlertCircle } from "lucide-react";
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
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    reference?: string;
    message?: string;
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
          message: "Unable to send dispatch. Please verify all fields.",
        });
        return;
      }

      setStatus({
        type: "success",
        reference: data.reference,
        message: "Your dispatch has crossed the threshold.",
      });
      reset();
    } catch {
      setStatus({
        type: "error",
        message: "Network error while sending dispatch. Please try again.",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6 border border-[#22201d]/15 bg-white/65 p-6 sm:p-8"
    >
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
            className="mt-2 w-full border border-[#22201d]/20 bg-white px-4 py-3 text-sm text-[#22201d] placeholder:text-[#8c8b89] focus:border-[#22201d] focus:outline-none"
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
            className="mt-2 w-full border border-[#22201d]/20 bg-white px-4 py-3 text-sm text-[#22201d] placeholder:text-[#8c8b89] focus:border-[#22201d] focus:outline-none"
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
          className="mt-2 w-full border border-[#22201d]/20 bg-white px-4 py-3 text-sm text-[#22201d] focus:border-[#22201d] focus:outline-none"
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
          className="mt-2 w-full border border-[#22201d]/20 bg-white px-4 py-3 text-sm text-[#22201d] placeholder:text-[#8c8b89] focus:border-[#22201d] focus:outline-none"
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

      {status.type === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-[#9e3f1b]/40 bg-[#9e3f1b]/10 p-4 text-sm text-[#22201d]"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#9e3f1b]" />
          <p>{status.message}</p>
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
