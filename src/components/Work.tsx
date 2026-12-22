"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Dictionary, WorkBrandKey, WorkChannel, WorkClip } from "@/i18n/dictionaries/types";

type Filter = "all" | WorkBrandKey;
type LightboxItem =
  | { kind: "clip"; data: WorkClip }
  | { kind: "channel"; data: WorkChannel };

const iconBtn =
  "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white/12 text-white ring-1 ring-white/15 transition-colors hover:bg-white/25 focus-visible:outline-white";

export default function Work({ t }: { t: Dictionary["work"] }) {
  const reduce = useReducedMotion();
  const dialog = useRef<HTMLDialogElement>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [index, setIndex] = useState<number | null>(null);

  const filters = useMemo(
    () => [
      { key: "all" as const, label: t.filterAll, count: t.clips.length },
      {
        key: "avora" as const,
        label: t.brands.avora,
        count: t.clips.filter((c) => c.brandKey === "avora").length,
      },
      {
        key: "hiwagyu" as const,
        label: t.brands.hiwagyu,
        count: t.clips.filter((c) => c.brandKey === "hiwagyu").length,
      },
    ],
    [t],
  );

  const visibleClips = useMemo(
    () => (filter === "all" ? t.clips : t.clips.filter((c) => c.brandKey === filter)),
    [filter, t.clips],
  );

  const lightboxItems = useMemo<LightboxItem[]>(
    () => [
      ...visibleClips.map((data): LightboxItem => ({ kind: "clip", data })),
      ...t.channels.map((data): LightboxItem => ({ kind: "channel", data })),
    ],
    [visibleClips, t.channels],
  );

  const active = index === null ? null : lightboxItems[index] ?? null;
  const total = lightboxItems.length;

  function open(i: number) {
    setIndex(i);
    dialog.current?.showModal();
  }

  function step(delta: number) {
    setIndex((i) => (i === null ? null : (i + delta + total) % total));
  }

  const gridClass =
    visibleClips.length === 2
      ? "mt-8 grid max-w-[30rem] grid-cols-2 gap-x-4 gap-y-8"
      : visibleClips.length === 3
        ? "mt-8 grid max-w-[46rem] grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3"
        : "mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5";

  return (
    <section id="work" aria-labelledby="work-title" className="container-page border-t border-line py-16 md:py-24">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[38rem]">
          <h2 id="work-title" className="display text-3xl font-bold leading-tight md:text-4xl">
            {t.title}
          </h2>
          <p className="mt-2 text-muted">{t.subtitle}</p>
        </div>

        <div
          role="group"
          aria-label={t.filterLabel}
          className="flex flex-wrap items-center gap-1.5 rounded-full bg-surface p-1 ring-1 ring-line self-start"
        >
          {filters.map((f) => {
            const selected = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(f.key)}
                className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  selected ? "text-white" : "text-muted hover:text-ink"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="work-filter-pill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {f.label}
                  <span
                    className={`tabular-nums text-xs ${selected ? "text-white/70" : "text-muted/75"}`}
                  >
                    {f.count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Video grid */}
      <div className={gridClass}>
        {visibleClips.map((clip, i) => (
          <button
            key={clip.id}
            type="button"
            onClick={() => open(i)}
            aria-haspopup="dialog"
            aria-label={`${t.play}: ${clip.brand} — ${clip.title} (${clip.duration})`}
            className="group flex cursor-pointer flex-col self-start text-left focus-visible:outline-offset-4"
          >
            <span className="relative block w-full aspect-[9/16] overflow-hidden rounded-[20px] bg-ink ring-1 ring-ink/10 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_22px_44px_-22px_rgba(25,27,58,0.5)] group-hover:ring-accent/60">
              <Image
                unoptimized
                fill
                src={`/images/work-${clip.id}.webp`}
                alt=""
                sizes="(min-width: 1024px) 220px, (min-width: 640px) 33vw, 50vw"
                className="object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105"
              />

              <span className="absolute right-2.5 top-2.5 rounded-full bg-ink/75 px-2.5 py-0.5 text-[11px] font-medium tabular-nums text-white backdrop-blur-sm">
                {clip.duration}
              </span>

              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/75 via-black/25 to-transparent p-3 pt-12">
                <span className="grid size-10 place-items-center rounded-full bg-white text-ink shadow-md transition-colors duration-200 group-hover:bg-accent group-hover:text-white">
                  <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true" className="translate-x-[1px]">
                    <path fill="currentColor" d="M4 2.5L15.5 9 4 15.5Z" />
                  </svg>
                </span>
              </span>
            </span>

            <span className="mt-3 flex flex-wrap items-center gap-x-1.5 text-xs">
              <span className="font-semibold text-accent">{clip.brand}</span>
              <span aria-hidden="true" className="text-ink/25">·</span>
              <span className="text-muted">{clip.tag}</span>
            </span>
            <span className="display mt-1 block text-[1rem] font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
              {clip.title}
            </span>
          </button>
        ))}
      </div>

      {/* Social channels */}
      <div className="mt-16 border-t border-line pt-12">
        <div className="max-w-[38rem]">
          <h3 className="display text-2xl font-bold">{t.channelsTitle}</h3>
          <p className="mt-1.5 text-sm text-muted">{t.channelsSubtitle}</p>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {t.channels.map((channel, i) => {
            const isActiveBrand = filter === "all" || filter === channel.brandKey;
            return (
              <button
                key={channel.platform}
                type="button"
                onClick={() => open(visibleClips.length + i)}
                aria-haspopup="dialog"
                aria-label={`${t.viewScreenshot}: ${channel.brand} ${channel.platform}`}
                className={`group flex cursor-pointer items-start gap-4 rounded-3xl bg-surface p-4 text-left ring-1 ring-line transition-all duration-300 hover:-translate-y-0.5 hover:ring-accent/55 hover:shadow-[0_20px_42px_-26px_rgba(25,27,58,0.45)] sm:gap-5 sm:p-5 ${
                  isActiveBrand ? "opacity-100" : "opacity-65 hover:opacity-100"
                }`}
              >
                <span className="relative block w-28 shrink-0 self-start overflow-hidden rounded-2xl bg-paper ring-1 ring-line sm:w-36 aspect-[944/2046]">
                  <Image
                    unoptimized
                    fill
                    src={channel.image}
                    alt={channel.alt}
                    sizes="(min-width: 640px) 144px, 112px"
                    className="object-cover object-top motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 right-2 grid size-7 place-items-center rounded-full bg-ink/75 text-xs text-white backdrop-blur-sm transition-colors group-hover:bg-accent"
                  >
                    ⤢
                  </span>
                </span>

                <span className="flex min-w-0 flex-1 flex-col self-stretch">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-lilac px-2.5 py-0.5 text-xs font-semibold text-ink">
                      {channel.platform}
                    </span>
                    <span className="truncate text-xs text-muted">{channel.handle}</span>
                  </span>

                  <span className="display mt-2 block text-xl font-bold leading-tight text-ink sm:text-2xl">
                    {channel.brand}
                  </span>

                  <span className="mt-3 flex flex-wrap gap-x-5 gap-y-2 border-y border-line py-2.5">
                    {channel.stats.map((stat) => (
                      <span key={stat.label} className="block">
                        <strong className="display block text-base font-bold leading-none text-ink tabular-nums sm:text-lg">
                          {stat.value}
                        </strong>
                        <span className="mt-0.5 block text-[11px] text-muted">{stat.label}</span>
                      </span>
                    ))}
                  </span>

                  <span className="mt-3 text-sm leading-relaxed text-muted">{channel.summary}</span>

                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-semibold text-accent">
                    {t.viewScreenshot}
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox dialog */}
      <dialog
        ref={dialog}
        aria-labelledby="media-title"
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.target instanceof HTMLVideoElement) return;
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="fixed inset-0 m-auto h-dvh w-screen max-h-none max-w-none bg-transparent p-0 text-white backdrop:bg-[#0e1026]/90 backdrop:backdrop-blur-sm open:flex open:flex-col"
      >
        {/* Top bar */}
        <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-xs text-white/65">
              <span className="font-semibold text-accent-soft">{active?.data.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{active?.kind === "clip" ? `${active.data.tag} · ${active.data.duration}` : active?.data.platform}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {(index ?? 0) + 1} / {total}
              </span>
            </p>
            <h3 id="media-title" aria-live="polite" className="display truncate text-base font-semibold sm:text-lg">
              {active?.kind === "clip" ? active.data.title : active?.data.handle}
            </h3>
          </div>
          <button type="button" className={iconBtn} aria-label={t.close} onClick={() => dialog.current?.close()}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Media stage */}
        <div
          className="relative mx-auto flex min-h-0 w-full max-w-4xl flex-1 items-center justify-center gap-4 px-4 sm:px-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) dialog.current?.close();
          }}
        >
          <button
            type="button"
            className={`${iconBtn} hidden sm:grid`}
            aria-label={t.prev}
            onClick={() => step(-1)}
          >
            ←
          </button>

          <div className="flex h-full min-w-0 flex-1 items-center justify-center">
            {active?.kind === "clip" && (
              <video
                key={active.data.id}
                className="max-h-full max-w-full rounded-2xl bg-black shadow-2xl"
                controls
                playsInline
                autoPlay
                preload="metadata"
                aria-label={active.data.title}
                poster={`/images/work-${active.data.id}.webp`}
                src={`/videos/${active.data.file}.mp4`}
              />
            )}
            {active?.kind === "channel" && (
              <a
                href={active.data.image}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full items-center justify-center cursor-zoom-in"
              >
                <Image
                  unoptimized
                  src={active.data.image}
                  alt={active.data.alt}
                  width={944}
                  height={2046}
                  className="max-h-full w-auto max-w-full rounded-2xl object-contain shadow-2xl"
                />
              </a>
            )}
          </div>

          <button
            type="button"
            className={`${iconBtn} hidden sm:grid`}
            aria-label={t.next}
            onClick={() => step(1)}
          >
            →
          </button>
        </div>

        {/* Bottom bar */}
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
          <p className="max-w-[38rem] text-center text-sm text-white/75 sm:text-left">
            {active?.data.summary}
          </p>

          <div className="flex items-center justify-center gap-3">
            {active?.kind === "channel" && (
              <a
                href={active.data.image}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white/12 px-4 text-xs font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-white/25"
              >
                {t.openFull}
                <span aria-hidden="true">↗</span>
              </a>
            )}
            <div className="flex items-center gap-2 sm:hidden">
              <button type="button" className={iconBtn} aria-label={t.prev} onClick={() => step(-1)}>
                ←
              </button>
              <button type="button" className={iconBtn} aria-label={t.next} onClick={() => step(1)}>
                →
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}
