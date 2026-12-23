"use client";

import { useState, type FormEvent } from "react";
import { INQUIRY_TOPICS } from "@/data/cynexisData";
import { ArrowRightIcon } from "@/components/Icons";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0].value);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setName("");
    setEmail("");
    setOrganization("");
    setTopic(INQUIRY_TOPICS[0].value);
    setMessage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-7 sm:p-10 rounded-3xl bg-white border border-[#E8EFFA] shadow-[0_16px_44px_rgba(0,85,253,0.06)] space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-bold tracking-wide text-[#0F172A] uppercase mb-2"
          >
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="w-full rounded-xl border border-[#E2E8F0] bg-[#F9FBFF] px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0055FD] focus:bg-white focus:ring-2 focus:ring-[#0055FD]/15 outline-none transition-all"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-bold tracking-wide text-[#0F172A] uppercase mb-2"
          >
            Work or Academic Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@roboticslab.org"
            className="w-full rounded-xl border border-[#E2E8F0] bg-[#F9FBFF] px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0055FD] focus:bg-white focus:ring-2 focus:ring-[#0055FD]/15 outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-org"
            className="block text-xs font-bold tracking-wide text-[#0F172A] uppercase mb-2"
          >
            Organization / Team
          </label>
          <input
            id="contact-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Autonomous Systems Lab"
            className="w-full rounded-xl border border-[#E2E8F0] bg-[#F9FBFF] px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0055FD] focus:bg-white focus:ring-2 focus:ring-[#0055FD]/15 outline-none transition-all"
          />
        </div>
        <div>
          <label
            htmlFor="contact-topic"
            className="block text-xs font-bold tracking-wide text-[#0F172A] uppercase mb-2"
          >
            Inquiry Topic
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full rounded-xl border border-[#E2E8F0] bg-[#F9FBFF] px-4 py-3 text-sm text-[#0F172A] focus:border-[#0055FD] focus:bg-white focus:ring-2 focus:ring-[#0055FD]/15 outline-none transition-all"
          >
            {INQUIRY_TOPICS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-bold tracking-wide text-[#0F172A] uppercase mb-2"
        >
          Project Details &amp; Requirements
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your voice control use case, target hardware, or latency goals..."
          className="w-full rounded-xl border border-[#E2E8F0] bg-[#F9FBFF] px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0055FD] focus:bg-white focus:ring-2 focus:ring-[#0055FD]/15 outline-none transition-all resize-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <p className="text-xs text-[#64748B]">
          All inquiries are reviewed directly by the CYNEXIS engineering team.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#0055FD] hover:bg-[#0041C7] text-white text-sm font-semibold shadow-[0_8px_24px_rgba(0,85,253,0.28)] active:scale-95 transition-all whitespace-nowrap"
        >
          <span>Send Inquiry</span>
          <ArrowRightIcon />
        </button>
      </div>

      {submitted && (
        <div
          role="status"
          className="rounded-xl bg-[#ECFDF5] border border-[#059669]/25 px-4 py-3 text-sm font-medium text-[#059669]"
        >
          Thank you! Your CYNEXIS inquiry has been recorded. We will respond
          within 24 hours.
        </div>
      )}
    </form>
  );
}
