"use client";

import { useState } from "react";
import { leadForm } from "@/content/lead-form";
import { site } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "preview" | "error";

const field =
  "mt-2 block w-full rounded-none border-0 border-b border-ink/30 bg-transparent px-0 py-3 text-lg text-ink placeholder:text-ink/40 focus:border-ink focus:outline-none focus:ring-0";
const label = "text-sm font-semibold";

export function LeadForm({ idPrefix = "lead" }: { idPrefix?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const id = (n: string) => `${idPrefix}-${n}`;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("company_website")) return; // honeypot: quietly drop bots

    if (!leadForm.supabaseUrl) {
      setStatus("preview");
      return;
    }
    const text = (k: string) => String(data.get(k) ?? "").trim();
    const lead = {
      name: text("name"),
      email: text("email"),
      company: text("company") || null,
      phone: text("phone") || null,
      reason: text("reason"),
      message: text("message"),
      page: window.location.pathname,
      source: site.domain,
    };
    setStatus("sending");
    try {
      const res = await fetch(`${leadForm.supabaseUrl}/rest/v1/${leadForm.table}`, {
        method: "POST",
        headers: {
          apikey: leadForm.publishableKey,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(lead),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent" || status === "preview") {
    return (
      <div role="status" className="py-6">
        <p className="font-display text-h3">Thank you. I&apos;ll get back to you within 24 hours.</p>
        <p className="mt-3 max-w-md text-mute-light">
          I read every message myself, so you&apos;ll hear from me, not an auto-reply.
        </p>
        {status === "preview" && (
          <p className="mt-6 inline-block bg-lime px-3 py-2 text-sm font-semibold text-ink">
            Preview only: the form isn&apos;t connected yet, so nothing was sent.
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-7 sm:grid-cols-2">
      <div>
        <label htmlFor={id("name")} className={label}>
          Your name
        </label>
        <input id={id("name")} name="name" required maxLength={200} autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor={id("email")} className={label}>
          Work email
        </label>
        <input
          id={id("email")}
          name="email"
          type="email"
          required
          maxLength={320}
          autoComplete="email"
          className={field}
        />
      </div>
      <div>
        <label htmlFor={id("company")} className={label}>
          Company <span className="font-normal text-mute-light">(optional)</span>
        </label>
        <input id={id("company")} name="company" maxLength={200} autoComplete="organization" className={field} />
      </div>
      <div>
        <label htmlFor={id("phone")} className={label}>
          Phone or WhatsApp <span className="font-normal text-mute-light">(optional)</span>
        </label>
        <input id={id("phone")} name="phone" type="tel" maxLength={50} autoComplete="tel" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={id("reason")} className={label}>
          What would you like to talk about?
        </label>
        <select id={id("reason")} name="reason" required defaultValue="" className={field}>
          <option value="" disabled>
            Choose one
          </option>
          {leadForm.reasons.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={id("message")} className={label}>
          Tell me a little about it
        </label>
        <textarea
          id={id("message")}
          name="message"
          required
          rows={4}
          maxLength={5000}
          placeholder="The role, the problem you're solving, or just say hello."
          className={`${field} resize-y`}
        />
      </div>
      {/* Honeypot: hidden from people, tempting to bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company website
          <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-12 items-center rounded-full bg-ink px-7 py-3 font-semibold text-paper transition-colors duration-300 hover:bg-cobalt disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p className="text-sm text-mute-light">
          I only use these details to reply to you.
        </p>
      </div>
      {status === "error" && (
        <p role="alert" className="text-sm font-semibold text-ink sm:col-span-2">
          Sorry, that didn&apos;t go through. Please try again, or{" "}
          <a href={site.social.linkedin} className="underline" target="_blank" rel="noopener noreferrer">
            message me on LinkedIn
          </a>
          .
        </p>
      )}
    </form>
  );
}
