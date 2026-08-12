"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import { Send, Loader2, Check } from "lucide-react";

const GitHubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.69 1.25 3.35.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 2.87-.39c.97 0 1.95.13 2.87.39 2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.66.8.55A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45z" />
  </svg>
);

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setError(data.message || "Something went wrong.");
        return;
      }
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setError("Unable to reach the server. Please try again.");
    }
  };

  return (
    <footer id="contact" className="relative overflow-hidden px-6 pb-12 pt-28 md:px-16">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[50vh] rounded-t-full blur-[150px] opacity-25"
        style={{ background: "radial-gradient(circle at 50% 100%, rgba(109,94,253,0.5), transparent 60%)" }} />

      <div className="relative mx-auto grid max-w-7xl gap-16 md:grid-cols-2">
        <div>
          <p className="mb-4 text-[13px] font-medium uppercase tracking-[0.3em] text-white/40">Contact</p>
          <h2 className="text-[clamp(2.2rem,6vw,4.5rem)] font-bold leading-[1.05] tracking-tight text-gradient">
            Let&apos;s build
            <br />
            something
            <br />
            <span className="text-white/40">resonant.</span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
            className="mt-8 max-w-md text-base font-extralight leading-relaxed text-white/50"
          >
            Have a brand to build, a pipeline to automate, or a printed garment to
            bring to life? Drop a line — I read everything.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1], delay: 0.15 }}
            className="mt-10 flex items-center gap-3"
          >
            <Magnetic>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition-all duration-300 hover:border-white/30 hover:text-white"
              >
                <GitHubIcon />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition-all duration-300 hover:border-white/30 hover:text-white"
              >
                <LinkedInIcon />
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.32, 0.72, 0, 1], delay: 0.1 }}
          className="glass-strong rounded-[24px] p-8 md:p-10"
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-9">
            <div className="group">
              <label className="mb-2 block text-[11px] font-medium uppercase tracking-widest text-white/40">
                Name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Your name"
                className="w-full border-b border-white/15 bg-transparent pb-3 text-lg font-light text-white placeholder-white/25 outline-none transition-all duration-300 focus:border-[#6d5efd]"
              />
            </div>

            <div className="group">
              <label className="mb-2 block text-[11px] font-medium uppercase tracking-widest text-white/40">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full border-b border-white/15 bg-transparent pb-3 text-lg font-light text-white placeholder-white/25 outline-none transition-all duration-300 focus:border-[#6d5efd]"
              />
            </div>

            <div className="group">
              <label className="mb-2 block text-[11px] font-medium uppercase tracking-widest text-white/40">
                Message
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={4}
                placeholder="Tell me about your project..."
                className="w-full resize-none border-b border-white/15 bg-transparent pb-3 text-lg font-light text-white placeholder-white/25 outline-none transition-all duration-300 focus:border-[#6d5efd]"
              />
            </div>

            {status === "error" && (
              <p className="text-sm font-medium text-red-400">{error}</p>
            )}

            <Magnetic>
              <button
                type="submit"
                disabled={status === "loading"}
                className="group flex w-full items-center justify-center gap-3 rounded-full px-8 py-4 text-sm font-semibold tracking-wide text-white transition-all duration-300 disabled:opacity-60 accent-glow"
                style={{ background: "rgba(109,94,253,0.85)" }}
              >
                {status === "loading" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : status === "success" ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-45 group-hover:translate-x-1" />
                )}
                {status === "loading"
                  ? "Sending..."
                  : status === "success"
                  ? "Message sent"
                  : "Send message"}
              </button>
            </Magnetic>
          </form>
        </motion.div>
      </div>

      {/* bottom bar */}
      <div className="relative mx-auto mt-20 flex max-w-7xl flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-sm font-extralight text-white/40 md:flex-row md:items-center">
        <p>© {new Date().getFullYear()} — Design &amp; Dev Portfolio. All rights reserved.</p>
        <p className="tracking-wide">Big type · Tight grids · Motion everywhere</p>
      </div>
    </footer>
  );
}
