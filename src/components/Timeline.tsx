"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import type { TimelineItem } from "@/i18n/dictionaries/types";

export default function Timeline({ items }: { items: TimelineItem[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <ol ref={ref} className="relative space-y-12 pl-8">
      <span aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-line" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: reduce ? 1 : scaleY }}
        className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-accent"
      />
      {items.map((item) => (
        <li key={item.role + item.org} className="relative">
          <span aria-hidden="true" className="absolute -left-8 top-2 size-[11px] rounded-full border-2 border-accent bg-paper" />
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="display text-2xl font-semibold">{item.role}</h3>
            <time dateTime={item.start} className="text-sm tabular-nums text-muted">
              {item.period}
            </time>
          </div>
          <p className="mt-0.5 font-medium text-accent">{item.org}</p>
          {item.highlight && (
            <p className="mt-4 inline-flex flex-wrap items-baseline gap-x-2 rounded-2xl bg-accent-soft px-4 py-2">
              <span className="display whitespace-nowrap text-2xl font-bold text-accent">{item.highlight.value}</span>
              <span className="text-sm text-ink/80">{item.highlight.label}</span>
            </p>
          )}
          <ul className="mt-4 max-w-[40rem] space-y-2 text-muted">
            {item.points.map((p) => (
              <li key={p} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-ink/25">
                {p}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
