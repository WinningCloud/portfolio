"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const arrowClass =
  "flex h-7 w-6 shrink-0 cursor-pointer items-center justify-center rounded-[5px] border border-black/5 bg-zinc-100 text-zinc-600 transition-colors hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 disabled:cursor-default disabled:opacity-30 dark:border-white/10 dark:bg-[#121214] dark:text-zinc-400 dark:hover:text-zinc-100";

/**
 * A sideways row with an arrow at each end. It moves on by one tile every
 * `interval` ms and starts over at the end. It holds still while the pointer or
 * keyboard focus is on it, while it is off screen, and for anyone who has asked
 * their system for less motion.
 */
export function ScrollRow({
  name,
  interval = 3000,
  children,
}: {
  /** What the row holds, for the arrow labels. */
  name: string;
  interval?: number;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [held, setHeld] = useState(false);
  const [onScreen, setOnScreen] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 1);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    // Fires once on observe, so this also sets the initial arrow state.
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.6 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (held || !onScreen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      const el = track.current;
      if (!el || el.children.length < 2) return;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 1) {
        el.scrollTo({ left: 0, behavior: "smooth" });
        return;
      }
      const [first, second] = el.children as unknown as HTMLElement[];
      el.scrollBy({ left: second.offsetLeft - first.offsetLeft, behavior: "smooth" });
    }, interval);

    return () => window.clearInterval(timer);
  }, [held, onScreen, interval]);

  const page = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * el.clientWidth, behavior: still ? "auto" : "smooth" });
  };

  return (
    <div
      ref={root}
      className="flex items-center gap-2"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      // Keyboard focus only: a mouse click would otherwise leave the row stopped.
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
    >
      <button type="button" aria-label={`Previous ${name}`} disabled={atStart} onClick={() => page(-1)} className={arrowClass}>
        <ChevronLeft className="h-4 w-4" />
      </button>

      <div
        ref={track}
        onScroll={update}
        className="relative flex min-w-0 flex-1 snap-x snap-mandatory gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>

      <button type="button" aria-label={`Next ${name}`} disabled={atEnd} onClick={() => page(1)} className={arrowClass}>
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
