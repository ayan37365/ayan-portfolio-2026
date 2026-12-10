"use client";

import { useState } from "react";
import { Send, Copy, Calendar, CheckCircle2, ArrowUpRight } from "lucide-react";

const categories = [
  "Web Experience",
  "AI / ML System",
  "Web3 Protocol",
  "Full-Stack Product",
] as const;
const budgets = ["$2k – $5k", "$5k – $10k", "$10k+"] as const;

type CategoryOption = (typeof categories)[number];
type BudgetOption = (typeof budgets)[number];

const CONTACT_EMAIL = "ayan37365@gmail.com";

function getSafeCalUrl(): string {
  const raw = process.env.NEXT_PUBLIC_CAL_URL;
  if (!raw) return "https://cal.com";
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" ? parsed.toString() : "https://cal.com";
  } catch {
    return "https://cal.com";
  }
}

function sanitizeLine(value: string, maxLen: number): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim()
    .slice(0, maxLen);
}

function sanitizeMultiline(value: string, maxLen: number): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLen);
}

export default function ContactTerminal() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState<CategoryOption>(categories[0]);
  const [budget, setBudget] = useState<BudgetOption>(budgets[1]);
  const [brief, setBrief] = useState("");

  const calUrl = getSafeCalUrl();

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        throw new Error("Clipboard API unavailable");
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeLine(name, 80);
    const cleanEmail = sanitizeLine(email, 120);

    if (!cleanName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg("Please enter a valid name and email address.");
      return;
    }

    setErrorMsg("");
    setName(cleanName);
    setEmail(cleanEmail);
    setBrief(sanitizeMultiline(brief, 1200));
    setSubmitted(true);
  };

  const safeCategory = categories.includes(category) ? category : categories[0];
  const safeBudget = budgets.includes(budget) ? budget : budgets[1];
  const cleanName = sanitizeLine(name, 80);
  const cleanEmail = sanitizeLine(email, 120);
  const cleanBrief = sanitizeMultiline(brief, 1200);

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Project Inquiry: ${safeCategory} (${safeBudget})`
  )}&body=${encodeURIComponent(
    `Hi Ayan,\n\nName: ${cleanName}\nEmail: ${cleanEmail}\nScope: ${safeCategory}\nBudget: ${safeBudget}\n\n${cleanBrief}`
  )}`;

  return (
    <section className="relative w-full py-24 md:py-32 px-5 sm:px-8 md:px-12 bg-[#efece3] z-20 text-[#111110]">
      <div className="max-w-7xl mx-auto pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <p className="font-mono text-[11px] text-[#5c5a52] tracking-[0.22em] uppercase mb-3">
                Availability · Open for Freelance Builds
              </p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.04em] text-[#111110] leading-[1.04]">
                Let&apos;s build something people{" "}
                <span className="marker-highlight">remember.</span>
              </h2>
              <p className="text-sm text-[#5c5a52] leading-relaxed mt-4 max-w-md">
                Taking on select builds across responsive web products, applied ML systems, and
                audited Web3 contracts.
              </p>
            </div>

            <div className="card-paper p-6 rounded-2xl flex flex-col gap-3">
              <span className="font-mono text-[10px] text-[#5c5a52] uppercase tracking-widest">
                Direct Email
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="group w-full flex items-center justify-between p-4 bg-[#f8f7f2] hover:bg-[#111110] hover:text-[#f8f7f2] border border-[#ddd9cc] hover:border-[#111110] rounded-xl transition-colors duration-200 ease-crafted cursor-pointer"
              >
                <span className="font-mono text-xs sm:text-sm truncate">
                  {copied ? "Copied to clipboard" : CONTACT_EMAIL}
                </span>
                {copied ? (
                  <CheckCircle2 size={16} className="text-[#d94b2b] shrink-0" />
                ) : (
                  <Copy size={16} className="opacity-60 group-hover:opacity-100 shrink-0" />
                )}
              </button>
            </div>

            <div className="card-paper p-6 rounded-2xl flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#5c5a52] uppercase tracking-widest">
                  Discovery Call
                </span>
                <span className="font-mono text-[10px] text-[#5c5a52]">15 Min · IST</span>
              </div>
              <p className="text-sm text-[#5c5a52] leading-relaxed">
                Prefer a quick live walkthrough of scope, architecture, and timeline?
              </p>
              <a
                href={calUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 p-4 bg-[#111110] text-[#f8f7f2] hover:bg-[#d94b2b] rounded-xl font-bold font-mono text-xs uppercase tracking-widest transition-colors duration-200 ease-crafted active:scale-[0.98]"
              >
                <Calendar size={15} /> Schedule Call
              </a>
            </div>
          </div>

          {/* Right Interactive Inquiry Form */}
          <div className="lg:col-span-7 rounded-3xl card-paper p-7 sm:p-10">
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center gap-5 min-h-[400px]">
                <div className="w-14 h-14 rounded-full bg-[#f4eb82] border border-[#d9cf5a] text-[#111110] flex items-center justify-center">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-[#111110]">
                  Inquiry Prepared, {cleanName}
                </h3>
                <p className="text-sm text-[#5c5a52] max-w-md leading-relaxed">
                  Your <span className="text-[#111110] font-semibold">{safeCategory}</span> brief (
                  {safeBudget}) is ready. Click below to open your email client pre-filled.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
                  <a
                    href={mailtoHref}
                    className="px-7 py-3.5 rounded-full bg-[#111110] text-[#f8f7f2] font-mono text-xs uppercase tracking-widest font-bold inline-flex items-center gap-2 hover:bg-[#d94b2b] transition-colors"
                  >
                    Open Email Dispatch <ArrowUpRight size={15} />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setBrief("");
                    }}
                    className="px-6 py-3.5 rounded-full border border-[#ddd9cc] text-xs font-mono uppercase tracking-widest text-[#111110] hover:border-[#111110] transition-colors cursor-pointer"
                  >
                    Edit Brief
                  </button>
                </div>
              </div>
            ) : (
              <form className="flex flex-col gap-7" onSubmit={handleSubmit} noValidate>
                <div className="flex items-center justify-between border-b border-[#ddd9cc] pb-4">
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#111110] font-semibold">
                    Project Inquiry
                  </h3>
                  <span className="font-mono text-[11px] text-[#5c5a52]">Response &lt; 24h</span>
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="font-mono text-xs text-[#d94b2b] bg-[#d94b2b]/10 px-4 py-2.5 rounded-xl border border-[#d94b2b]/30"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-name"
                      className="font-mono text-[11px] text-[#5c5a52] uppercase tracking-widest"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={80}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="bg-transparent border-b border-[#ddd9cc] px-0 py-2.5 text-[#111110] placeholder:text-[#a19e94] font-sans focus:outline-none focus:border-[#111110] transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-email"
                      className="font-mono text-[11px] text-[#5c5a52] uppercase tracking-widest"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={120}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@studio.co"
                      className="bg-transparent border-b border-[#ddd9cc] px-0 py-2.5 text-[#111110] placeholder:text-[#a19e94] font-sans focus:outline-none focus:border-[#111110] transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[11px] text-[#5c5a52] uppercase tracking-widest">
                    Project Scope
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setCategory(item)}
                        className={`px-4 py-2 rounded-full font-mono text-xs transition-colors duration-200 ease-crafted cursor-pointer border ${
                          category === item
                            ? "bg-[#111110] text-[#f8f7f2] border-[#111110] font-semibold"
                            : "bg-[#f8f7f2] text-[#111110] border-[#ddd9cc] hover:border-[#111110]"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[11px] text-[#5c5a52] uppercase tracking-widest">
                    Estimated Investment
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {budgets.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setBudget(item)}
                        className={`px-4 py-2 rounded-full font-mono text-xs transition-colors duration-200 ease-crafted cursor-pointer border ${
                          budget === item
                            ? "bg-[#f4eb82] text-[#111110] border-[#d9cf5a] font-semibold"
                            : "bg-[#f8f7f2] text-[#111110] border-[#ddd9cc] hover:border-[#111110]"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-brief"
                    className="font-mono text-[11px] text-[#5c5a52] uppercase tracking-widest"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="contact-brief"
                    rows={3}
                    maxLength={1200}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Share your goals, timeline, and key deliverables..."
                    className="bg-transparent border-b border-[#ddd9cc] px-0 py-2 text-[#111110] placeholder:text-[#a19e94] font-sans focus:outline-none focus:border-[#111110] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-1 px-8 py-4 bg-[#111110] text-[#f8f7f2] hover:bg-[#d94b2b] rounded-xl transition-colors duration-200 ease-crafted active:scale-[0.98] flex justify-center items-center gap-2 font-mono text-xs tracking-widest uppercase font-bold cursor-pointer"
                >
                  Prepare Inquiry <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
