"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const DURATION = 3800;

/**
 * The portrait shown as a social "story": progress bars on top, a caption
 * that changes per segment. Tap the left/right half (or use arrow keys) to
 * move between segments, like on a phone.
 */
export default function StoryFrame({ stories, alt, name }: { stories: string[]; alt: string; name: string }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + stories.length) % stories.length),
    [stories.length],
  );

  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setTimeout(() => go(1), DURATION);
    return () => window.clearTimeout(id);
  }, [index, paused, reduce, go]);

  return (
    <div
      className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-lilac shadow-[0_30px_60px_-30px_rgba(25,27,58,0.45)] ring-1 ring-ink/5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Image
        src="/images/bao-trang.webp"
        alt={alt}
        fill
        priority
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 85vw"
        className="object-cover object-[50%_30%]"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/45 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/60 to-transparent" />

      {/* progress bars */}
      <div className="absolute inset-x-4 top-4 flex gap-1.5" aria-hidden="true">
        {stories.map((_, i) => (
          <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35">
            <motion.span
              key={`${i}-${index}`}
              className="block h-full origin-left rounded-full bg-white"
              initial={{ scaleX: i < index ? 1 : 0 }}
              animate={{ scaleX: i < index ? 1 : i === index ? 1 : 0 }}
              transition={
                i === index && !reduce && !paused
                  ? { duration: DURATION / 1000, ease: "linear" }
                  : { duration: 0 }
              }
            />
          </span>
        ))}
      </div>

      <div className="absolute inset-x-4 top-7 flex items-center gap-2 text-white">
        <span className="grid size-7 place-items-center rounded-full bg-accent text-[11px] font-semibold">BT</span>
        <span className="text-sm font-semibold">{name}</span>
      </div>

      <div className="absolute inset-x-5 bottom-5" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            className="display text-2xl font-semibold leading-tight text-white"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            {stories[index]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* tap zones */}
      <button
        type="button"
        aria-label="Previous"
        onClick={() => go(-1)}
        className="absolute inset-y-0 left-0 w-1/3 cursor-w-resize focus-visible:outline-offset-[-4px]"
      />
      <button
        type="button"
        aria-label="Next"
        onClick={() => go(1)}
        className="absolute inset-y-0 right-0 w-2/3 cursor-e-resize focus-visible:outline-offset-[-4px]"
      />
    </div>
  );
}
