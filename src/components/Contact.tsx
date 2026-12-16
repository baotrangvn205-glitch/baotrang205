"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Dictionary } from "@/i18n/dictionaries/types";

export default function Contact({ t }: { t: Dictionary["contact"] }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(t.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${t.email}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ink text-white">
      <div className="container-page py-20 md:py-28">
        <h2 id="contact-title" className="display text-[clamp(2.75rem,8vw,6rem)] font-extrabold leading-[0.95]">
          {t.title}
        </h2>
        <p className="mt-6 max-w-[36rem] text-lg text-white/70">{t.body}</p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${t.email}`}
            className="display break-all text-2xl font-semibold underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent-soft sm:text-4xl"
          >
            {t.email}
          </a>
          <button
            type="button"
            onClick={copy}
            className="relative inline-flex h-10 min-w-[9rem] items-center justify-center rounded-full border border-white/25 px-4 text-sm font-semibold transition-colors hover:border-white/60"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "done" : "copy"}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                aria-live="polite"
              >
                {copied ? `✓ ${t.copied}` : t.copy}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>

        <dl className="mt-14 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-3">
          <div>
            <dt className="text-sm text-white/55">{t.emailLabel}</dt>
            <dd className="mt-1">
              <a href={`mailto:${t.email}`} className="hover:text-accent-soft">{t.email}</a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-white/55">{t.phoneLabel}</dt>
            <dd className="mt-1">
              <a href={`tel:${t.phone.replace(/\s/g, "")}`} className="tabular-nums hover:text-accent-soft">{t.phone}</a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-white/55">{t.locationLabel}</dt>
            <dd className="mt-1">{t.location}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
