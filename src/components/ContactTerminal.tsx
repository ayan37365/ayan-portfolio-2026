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
    <section className="relative w-full py-28 md:py-36 px-6 md:px-12 flex flex-col items-center justify-center bg-gradient-to-b from-[#15062b] via-[#1f0940] to-[#110424] border-t border-white/10 z-20 overflow-hidden text-white">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[320px] rounded-full bg-purple-500/18 blur-[140px] pointer-events-none" />

      <div className="max-w-6xl w-full relative z-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <p className="font-mono text-xs text-purple-200/80 tracking-[0.22em] uppercase mb-3">
                Availability · Select Contracts
              </p>
              <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter text-white leading-[1.05]">
                Let&apos;s build something{" "}
                <span className="bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent">
                  singular.
                </span>
              </h2>
              <p className="text-sm text-white/70 leading-relaxed mt-4 max-w-md">
                Taking on select freelance builds across bespoke web experiences, ML integrations,
                and audited Web3 products.
              </p>
            </div>

            <div className="glass-purple p-6 rounded-3xl flex flex-col gap-3">
              <span className="font-mono text-[11px] text-purple-200/75 uppercase tracking-widest">
                Direct Email
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="group w-full flex items-center justify-between p-4 bg-white/10 hover:bg-white/15 border border-white/15 hover:border-white/50 rounded-2xl transition-all cursor-pointer"
              >
                <span className="font-mono text-xs sm:text-sm text-white truncate">
                  {copied ? "Copied to clipboard" : CONTACT_EMAIL}
                </span>
                {copied ? (
                  <CheckCircle2 size={16} className="text-white shrink-0" />
                ) : (
                  <Copy size={16} className="text-purple-200 group-hover:text-white shrink-0" />
                )}
              </button>
            </div>

            <div className="glass-purple p-6 rounded-3xl flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-purple-200/75 uppercase tracking-widest">
                  Discovery Call
                </span>
                <span className="font-mono text-[10px] text-white/60">15 Min · IST</span>
              </div>
              <p className="text-sm text-white/75 leading-relaxed">
                Prefer a quick live walkthrough of scope, architecture, and timeline?
              </p>
              <a
                href={calUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 p-4 bg-white text-[#190933] hover:bg-purple-100 hover:shadow-[0_12px_36px_rgba(255,255,255,0.28)] hover:-translate-y-0.5 rounded-2xl font-bold font-mono text-xs uppercase tracking-widest transition-all"
              >
                <Calendar size={15} /> Schedule Call
              </a>
            </div>
          </div>

          {/* Right Interactive Inquiry Studio */}
          <div className="lg:col-span-7 rounded-3xl border border-white/20 glass-purple p-7 sm:p-10">
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center gap-5 min-h-[420px]">
                <div className="w-14 h-14 rounded-full bg-white/15 border border-white/25 text-white flex items-center justify-center">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                  Inquiry Prepared, {cleanName}
                </h3>
                <p className="text-sm text-white/75 max-w-md leading-relaxed">
                  Your <span className="text-white font-semibold">{safeCategory}</span> brief (
                  {safeBudget}) is ready. Click below to open your mail client pre-filled and send
                  it directly.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
                  <a
                    href={mailtoHref}
                    className="px-7 py-3.5 rounded-full bg-white text-[#190933] font-mono text-xs uppercase tracking-widest font-bold inline-flex items-center gap-2 hover:bg-purple-200 transition-colors"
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
                    className="px-6 py-3.5 rounded-full border border-white/25 text-xs font-mono uppercase tracking-widest text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Edit Brief
                  </button>
                </div>
              </div>
            ) : (
              <form className="flex flex-col gap-8" onSubmit={handleSubmit} noValidate>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-purple-200">
                    Project Inquiry
                  </h3>
                  <span className="font-mono text-[11px] text-white/50">Response &lt; 24h</span>
                </div>

                {errorMsg && (
                  <p role="alert" className="font-mono text-xs text-purple-200 bg-white/10 px-4 py-2.5 rounded-xl border border-white/20">
                    {errorMsg}
                  </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-name"
                      className="font-mono text-[11px] text-purple-200/85 uppercase tracking-widest"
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
                      className="bg-transparent border-b border-white/25 px-0 py-2.5 text-white placeholder:text-white/30 font-sans focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-email"
                      className="font-mono text-[11px] text-purple-200/85 uppercase tracking-widest"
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
                      className="bg-transparent border-b border-white/25 px-0 py-2.5 text-white placeholder:text-white/30 font-sans focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[11px] text-purple-200/85 uppercase tracking-widest">
                    Project Scope
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {categories.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setCategory(item)}
                        className={`px-4 py-2 rounded-full font-mono text-xs transition-all cursor-pointer border ${
                          category === item
                            ? "bg-white text-[#190933] border-white font-semibold shadow-md"
                            : "bg-white/5 text-white/80 border-white/15 hover:border-white/40"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[11px] text-purple-200/85 uppercase tracking-widest">
                    Estimated Investment
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {budgets.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setBudget(item)}
                        className={`px-4 py-2 rounded-full font-mono text-xs transition-all cursor-pointer border ${
                          budget === item
                            ? "bg-white text-[#190933] border-white font-semibold shadow-md"
                            : "bg-white/5 text-white/80 border-white/15 hover:border-white/40"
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
                    className="font-mono text-[11px] text-purple-200/85 uppercase tracking-widest"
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
                    className="bg-transparent border-b border-white/25 px-0 py-2 text-white placeholder:text-white/30 font-sans focus:outline-none focus:border-white transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-1 group relative px-8 py-4 bg-white text-[#190933] overflow-hidden rounded-2xl transition-all hover:shadow-[0_14px_40px_rgba(255,255,255,0.28)] flex justify-center items-center cursor-pointer"
                >
                  <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent,rgba(147,51,234,0.2),transparent)] -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
                  <span className="relative z-10 flex items-center gap-2 font-mono text-sm tracking-widest uppercase font-bold">
                    Prepare Inquiry <Send size={15} />
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
