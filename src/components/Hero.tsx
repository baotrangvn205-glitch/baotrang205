"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { Dictionary } from "@/i18n/dictionaries/types";
import StoryFrame from "./StoryFrame";

export default function Hero({ t, cvHref }: { t: Dictionary["hero"]; cvHref: string }) {
  const reduce = useReducedMotion();
  const words = t.name.split(" ");

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: 0.1 } },
  };
  const rise: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: "0.4em", fontStretch: "75%" },
        show: { opacity: 1, y: 0, fontStretch: "100%", transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
      };
  const fade: Variants = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };

  return (
    <section id="top" aria-labelledby="hero-title" className="container-page pb-20 pt-8 md:pb-28 md:pt-14">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] md:gap-16">
        <motion.div variants={container} initial="hidden" animate="show" className="order-2 md:order-1">
          <motion.p variants={fade} className="text-lg text-muted">
            {t.greeting}
          </motion.p>
          <h1 id="hero-title" className="display mt-1 text-[clamp(4rem,13vw,9.5rem)] font-extrabold leading-[0.9] pb-[0.18em]">
            {words.map((word, i) => (
              <motion.span key={i} variants={rise} className="block">
                {word}
              </motion.span>
            ))}
          </h1>
          <motion.p variants={fade} className="display mt-6 text-xl font-medium text-accent md:text-2xl">
            {t.role}
          </motion.p>
          <motion.p variants={fade} className="mt-4 max-w-[34rem] text-[1.0625rem] text-muted">
            {t.intro}
          </motion.p>
          <motion.div variants={fade} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              {t.ctaPrimary}
            </a>
            <a
              href={cvHref}
              download
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-surface px-6 py-3 text-sm font-semibold transition-colors hover:border-ink/40"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 20h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {t.ctaCv}
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="order-1 mx-auto w-full max-w-[22rem] md:order-2 md:max-w-none"
          initial={reduce ? false : { opacity: 0, rotate: 3, y: 24 }}
          animate={{ opacity: 1, rotate: 0, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
        >
          <StoryFrame stories={t.stories} alt={t.photoAlt} name={t.name} />
          <p className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-muted md:justify-start">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
            </span>
            {t.status}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
