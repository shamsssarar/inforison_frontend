"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const CRITICAL_ASSETS = [
  "/images/hero/hero-bg.png",
  "/images/hero/hero.png",
  "/images/hero/hero1.png",
  "/images/hero/hero2.png",
];

const SPARKLES = [
  { src: "/icons/sparkle-5.svg", size: 10, milestone: 20 },
  { src: "/icons/sparkle-3.svg", size: 20, milestone: 45 },
  { src: "/icons/sparkle-1.svg", size: 30, milestone: 70 },
  { src: "/icons/sparkle-2.svg", size: 20, milestone: 85 },
  { src: "/icons/sparkle-4.svg", size: 10, milestone: 100 },
];

const MIN_DURATION_MS = 1450;
const MAX_WAIT_MS = 3200;

function statusLabelFor(progress: number) {
  if (progress < 30) return "INITIALIZING PANEL";
  if (progress < 65) return "SYNCING 4,562+ SERVICES";
  if (progress < 100) return "VERIFYING 12 PLATFORMS";
  return "READY TO LAUNCH";
}

export default function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "revealing" | "done">(
    "loading",
  );
  const readyRef = useRef(false);
  const dismissedRef = useRef(false);

  const finishLoading = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setProgress(100);
    setPhase("revealing");
  }, []);

  // Lock page scroll while the preloader curtains are covering the viewport.
  useEffect(() => {
    if (phase === "done") return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [phase]);

  // Allow instant keyboard skip with Escape.
  useEffect(() => {
    if (phase !== "loading") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") finishLoading();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, finishLoading]);

  // Track real font + critical Hero image readiness alongside smooth RAF progress.
  useEffect(() => {
    if (prefersReducedMotion) {
      const id = window.setTimeout(finishLoading, 180);
      return () => window.clearTimeout(id);
    }

    let loadedCount = 0;
    const totalTasks = CRITICAL_ASSETS.length + 1; // +1 for document.fonts.ready
    let assetRatio = 0;

    const markTaskDone = () => {
      loadedCount += 1;
      assetRatio = Math.min(1, loadedCount / totalTasks);
      if (loadedCount >= totalTasks) {
        readyRef.current = true;
      }
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(markTaskDone).catch(markTaskDone);
    } else {
      markTaskDone();
    }

    CRITICAL_ASSETS.forEach((src) => {
      const img = new window.Image();
      img.onload = markTaskDone;
      img.onerror = markTaskDone;
      img.src = src;
    });

    const safetyTimeout = window.setTimeout(() => {
      readyRef.current = true;
    }, MAX_WAIT_MS);

    const startTime = performance.now();
    let rafId = 0;
    let holdTimeout = 0;

    const tick = (now: number) => {
      if (dismissedRef.current) return;

      const elapsed = now - startTime;
      const timeRatio = Math.min(1, elapsed / MIN_DURATION_MS);
      // Ease-out curve so the counter glides fast initially and settles cleanly.
      const easedTime = 1 - Math.pow(1 - timeRatio, 2.4);

      const ceiling = readyRef.current
        ? 100
        : Math.min(92, Math.round(45 + assetRatio * 47));
      const next = Math.min(ceiling, Math.round(easedTime * 100));

      setProgress(next);

      if (readyRef.current && timeRatio >= 1 && next >= 100) {
        holdTimeout = window.setTimeout(finishLoading, 240);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimeout);
      window.clearTimeout(holdTimeout);
    };
  }, [prefersReducedMotion, finishLoading]);

  if (phase === "done") return null;

  const isRevealing = phase === "revealing";
  const formattedCount = String(progress).padStart(2, "0");

  return (
    <div
      aria-busy={!isRevealing}
      aria-label="Loading Inforisen"
      className="fixed inset-0 z-[100] select-none overflow-hidden"
      role="status"
    >
      {/* Left Magnetic Obsidian Curtain */}
      <motion.div
        animate={{ x: isRevealing ? "-100%" : "0%" }}
        className="absolute inset-y-0 left-0 w-1/2 bg-[#050505]"
        initial={{ x: "0%" }}
        transition={{
          duration: prefersReducedMotion ? 0.25 : 0.85,
          ease: [0.76, 0, 0.24, 1],
        }}
      >
        {/* Warm champagne-orange seam edge that glows as the curtains part */}
        <motion.span
          animate={{ opacity: isRevealing ? 0.95 : 0.22 }}
          aria-hidden="true"
          className="absolute inset-y-0 right-0 w-px bg-[linear-gradient(180deg,transparent_0%,#FDF5A6_32%,#FF8A3D_68%,transparent_100%)] shadow-[0_0_24px_2px_rgba(255,138,61,0.75)]"
          transition={{ duration: 0.35 }}
        />
      </motion.div>

      {/* Right Magnetic Obsidian Curtain */}
      <motion.div
        animate={{ x: isRevealing ? "100%" : "0%" }}
        className="absolute inset-y-0 right-0 w-1/2 bg-[#050505]"
        initial={{ x: "0%" }}
        onAnimationComplete={() => {
          if (isRevealing) setPhase("done");
        }}
        transition={{
          duration: prefersReducedMotion ? 0.25 : 0.85,
          ease: [0.76, 0, 0.24, 1],
        }}
      >
        <motion.span
          animate={{ opacity: isRevealing ? 0.95 : 0.22 }}
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-px bg-[linear-gradient(180deg,transparent_0%,#FDF5A6_32%,#FF8A3D_68%,transparent_100%)] shadow-[0_0_24px_2px_rgba(255,138,61,0.75)]"
          transition={{ duration: 0.35 }}
        />
      </motion.div>

      {/* Foreground Kinetic Wordmark & HUD */}
      <AnimatePresence>
        {!isRevealing ? (
          <motion.div
            className="relative z-10 flex h-full w-full flex-col justify-between px-6 py-7 sm:px-10 sm:py-9 lg:px-14 lg:py-11"
            exit={{ opacity: 0, scale: 0.97 }}
            initial={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {/* Ambient radial orange aura tracking progress */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[min(780px,95vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF8A3D]/12 blur-[120px] transition-opacity duration-300"
              style={{ opacity: 0.35 + (progress / 100) * 0.65 }}
            />

            {/* Top Bar: Brand Tag + Skip Button */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#8F542E] bg-[#231F20]/90 px-3.5 py-1.5">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF8A3D]" />
                <span className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#FF8A3D] uppercase sm:text-[12px]">
                  World&apos;s #1 SMM Panel
                </span>
              </div>

              <button
                className="cursor-pointer rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[12px] font-medium tracking-[0.08em] text-[#D2D2D2] transition-colors hover:border-[#FF8A3D]/60 hover:text-[#F7F2F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8A3D]"
                onClick={finishLoading}
                type="button"
              >
                Skip →
              </button>
            </div>

            {/* Center Stage: Kinetic Liquid-Fill Inforisen Wordmark */}
            <div className="relative z-10 flex flex-col items-center gap-6">
              <div className="relative w-[min(680px,84vw)]">
                {/* Base dimmed outline silhouette */}
                <Image
                  alt="Inforisen"
                  className="block h-auto w-full opacity-20 brightness-75 grayscale"
                  height={207}
                  preload
                  src="/icons/inforisen-watermark.svg"
                  width={1111}
                />

                {/* Active glowing liquid-fill layer clipped left-to-right */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    clipPath: `inset(0 ${100 - progress}% 0 0)`,
                  }}
                >
                  <Image
                    alt=""
                    className="block h-auto w-full brightness-125 drop-shadow-[0_0_20px_rgba(255,138,61,0.85)]"
                    height={207}
                    preload
                    src="/icons/inforisen-watermark.svg"
                    width={1111}
                  />
                </div>

                {/* Leading-edge champagne shimmer scanline */}
                {progress > 2 && progress < 99 ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-3 -bottom-3 w-[2px] -translate-x-1/2 bg-[linear-gradient(180deg,transparent_0%,#FDF5A6_45%,#FF8A3D_55%,transparent_100%)] shadow-[0_0_16px_3px_rgba(253,245,166,0.65)]"
                    style={{ left: `${progress}%` }}
                  />
                ) : null}
              </div>

              <p className="font-mono text-[11px] font-medium tracking-[0.24em] text-[#D2D2D2]/85 uppercase sm:text-[12px]">
                {statusLabelFor(progress)}
              </p>
            </div>

            {/* Bottom HUD: Milestone Sparkles + Oversized Geist Mono Counter */}
            <div className="relative z-10 flex items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <div
                  aria-hidden="true"
                  className="flex h-[30px] items-center gap-1"
                >
                  {SPARKLES.map((sparkle, index) => {
                    const lit = progress >= sparkle.milestone;
                    return (
                      <motion.div
                        animate={{
                          scale: lit ? 1.12 : 0.85,
                          opacity: lit ? 1 : 0.25,
                        }}
                        key={`${sparkle.src}-${index}`}
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 20,
                        }}
                      >
                        <Image
                          alt=""
                          className={
                            lit
                              ? "drop-shadow-[0_0_10px_rgba(255,138,61,0.9)]"
                              : ""
                          }
                          height={sparkle.size}
                          src={sparkle.src}
                          width={sparkle.size}
                        />
                      </motion.div>
                    );
                  })}
                </div>
                <span className="hidden font-mono text-[11px] tracking-[0.14em] text-[#D2D2D2]/60 uppercase sm:inline">
                  2.4M+ Orders Delivered · 20+ Countries
                </span>
              </div>

              <div className="flex items-baseline gap-1 font-mono leading-none">
                <span className="text-[48px] font-medium tracking-[-0.05em] text-[#F7F2F2] tabular-nums sm:text-[68px] lg:text-[84px]">
                  {formattedCount}
                </span>
                <span className="text-[20px] font-semibold text-[#FF8A3D] sm:text-[26px] lg:text-[32px]">
                  %
                </span>
              </div>
            </div>

            {/* Bottom Hairline Gradient Progress Track */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/10"
            >
              <div
                className="h-full bg-[linear-gradient(90deg,#FDF5A6_0%,#FF8A3D_60%,#FE6511_100%)] shadow-[0_0_12px_rgba(255,138,61,0.9)]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
