"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProjectCard from "./ProjectCard";
import { projects } from "@/lib/projects";

// 3D ring carousel: cards orbit on an ellipse. The front card is full size;
// cards further back shrink (perspective), dim, and rise slightly, so the
// ring reads as if viewed from just above.
// Positions are written straight to the DOM each animation frame, so the
// React tree only re-renders when the front card changes (for the dots).

const LOOP_SECONDS = 40; // one full revolution
const REDUCED_LOOP_SECONDS = 90; // slower revolution when OS animations are off
const TAU = Math.PI * 2;
const DEPTH = 700; // px the back of the ring sits behind the front
const RISE = 36; // px the back of the ring is lifted
const SWIPE_PX = 40;

function cardStyle(i: number, n: number, angle: number, stageWidth: number): CSSProperties {
  const rx = Math.min(stageWidth * 0.36, 400);
  const t = (i * TAU) / n - angle;
  const s = Math.sin(t);
  const c = Math.cos(t);
  const d = (c + 1) / 2; // 1 = front, 0 = back
  return {
    transform: `translateX(-50%) perspective(1200px) translate3d(${(s * rx).toFixed(1)}px, ${(
      -(1 - d) * RISE
    ).toFixed(1)}px, ${(((c - 1) * DEPTH) / 2).toFixed(1)}px) rotateY(${(-s * 18).toFixed(1)}deg)`,
    opacity: (0.3 + 0.7 * d).toFixed(3),
    filter: `brightness(${(0.45 + 0.55 * d).toFixed(3)})`,
    zIndex: Math.round(d * 100),
    pointerEvents: d < 0.25 ? "none" : "auto",
  };
}

export default function ProjectCarousel() {
  const n = projects.length;
  const step = TAU / n;

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const angle = useRef(0);
  const target = useRef<number | null>(null);
  const paused = useRef(false);
  const reduced = useRef(false);
  const dirty = useRef(true);
  const swipeStart = useRef<number | null>(null);
  const swiped = useRef(false);
  const [active, setActive] = useState(0);

  // Deterministic first paint (matches server render). After mount the
  // animation loop owns these styles; React never rewrites them because
  // this object never changes.
  const initial = useMemo(
    () => projects.map((_, i) => cardStyle(i, n, 0, 1000)),
    [n]
  );

  const seek = useCallback(
    (to: number) => {
      target.current = to;
      dirty.current = true;
    },
    []
  );

  const goTo = useCallback(
    (i: number) => {
      // Nearest angle that puts card i in front.
      const base = i * step;
      const k = Math.round((angle.current - base) / TAU);
      seek(base + k * TAU);
    },
    [seek, step]
  );

  const shift = useCallback(
    (dir: 1 | -1) => {
      const from = target.current ?? angle.current;
      seek((Math.round(from / step) + dir) * step);
    },
    [seek, step]
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => (reduced.current = mq.matches);
    onMq();
    mq.addEventListener("change", onMq);

    const onResize = () => (dirty.current = true);
    window.addEventListener("resize", onResize);

    let raf = 0;
    let last = performance.now();
    let lastActive = -1;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (target.current !== null) {
        const diff = target.current - angle.current;
        if (reduced.current || Math.abs(diff) < 0.0005) {
          angle.current = target.current;
          target.current = null;
        } else {
          angle.current += diff * Math.min(1, dt * 7);
        }
        dirty.current = true;
      } else if (!paused.current) {
        // Reduced-motion visitors still get a spin, just a slower one.
        const loop = reduced.current ? REDUCED_LOOP_SECONDS : LOOP_SECONDS;
        angle.current += (TAU / loop) * dt;
        dirty.current = true;
      }

      if (dirty.current) {
        dirty.current = false;
        const w = stageRef.current?.clientWidth ?? 1000;
        cardRefs.current.forEach((el, i) => {
          if (el) Object.assign(el.style, cardStyle(i, n, angle.current, w));
        });
        const front = (((Math.round(angle.current / step) % n) + n) % n);
        if (front !== lastActive) {
          lastActive = front;
          setActive(front);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", onMq);
      window.removeEventListener("resize", onResize);
    };
  }, [n, step]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onFocus={() => (paused.current = true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) paused.current = false;
      }}
    >
      <div
        ref={stageRef}
        className="relative h-[540px] overflow-hidden sm:h-[590px]"
        style={{ touchAction: "pan-y" }}
        onPointerDown={(e) => {
          swipeStart.current = e.clientX;
          swiped.current = false;
        }}
        onPointerUp={(e) => {
          if (swipeStart.current === null) return;
          const dx = e.clientX - swipeStart.current;
          swipeStart.current = null;
          if (Math.abs(dx) > SWIPE_PX) {
            swiped.current = true;
            shift(dx < 0 ? 1 : -1);
          }
        }}
        onClickCapture={(e) => {
          // A swipe that ends on a card shouldn't open it.
          if (swiped.current) {
            e.preventDefault();
            e.stopPropagation();
            swiped.current = false;
          }
        }}
      >
        {projects.map((p, i) => (
          <div
            key={p.role}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            style={initial[i]}
            className="absolute left-1/2 top-12 w-[250px] rounded-2xl bg-[#17171a] will-change-transform sm:w-[320px]"
            onFocus={() => goTo(i)}
            // Pause only while the cursor is on a card, not anywhere on the
            // full-width stage, so the ring keeps moving while people read.
            onMouseEnter={() => (paused.current = true)}
            onMouseLeave={() => (paused.current = false)}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}: ${p.role}`}
          >
            <ProjectCard
              project={p}
              index={i + 1}
              sizes="320px"
              maxTags={3}
              inCarousel
            />
          </div>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => shift(-1)}
          aria-label="Previous project"
          className="rounded-full border border-white/10 bg-white/[0.03] p-2.5 text-ink-subtle transition hover:border-accent/50 hover:text-accent"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="flex gap-2">
          {projects.map((p, i) => (
            <button
              key={p.role}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${p.role}`}
              aria-current={i === active ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all ${
                i === active ? "w-6 bg-accent" : "w-1.5 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => shift(1)}
          aria-label="Next project"
          className="rounded-full border border-white/10 bg-white/[0.03] p-2.5 text-ink-subtle transition hover:border-accent/50 hover:text-accent"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
