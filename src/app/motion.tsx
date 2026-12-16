"use client";

import { useEffect, useRef, useState, type ReactNode, type MouseEvent as ReactMouseEvent } from "react";

/* ---------- helpers ---------- */

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** 0→1 for t in [start, end] */
const range = (t: number, start: number, end: number) => clamp((t - start) / (end - start));

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/**
 * Scroll progress of an element.
 * mode "sticky": 0 when its top hits the viewport top, 1 when its bottom hits the viewport bottom.
 * mode "through": 0 when its top enters the viewport bottom, 1 when its top reaches `endAt` of the viewport.
 */
function useScrollProgress<T extends HTMLElement>(mode: "sticky" | "through", endAt = 0.35) {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const next =
        mode === "sticky"
          ? clamp(-r.top / Math.max(1, r.height - vh))
          : clamp((vh - r.top) / (vh * (1 - endAt)));
      setP(next);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [mode, endAt]);
  return [ref, p] as const;
}

/* ---------- Reveal: fade-up when it enters the viewport ---------- */

export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "p" | "h2";
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${className} motion-safe:transition-all motion-safe:duration-700 motion-safe:ease-out ${
        shown ? "opacity-100 translate-y-0" : "motion-safe:opacity-0 motion-safe:translate-y-8"
      }`}
    >
      {children}
    </Tag>
  );
}

/* ---------- Hero spotlight: an orange lens follows the cursor and reveals color ---------- */

export function Spotlight({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 62, y: 45 });
  const [active, setActive] = useState(false);
  const reduced = useReducedMotion();

  // Idle animation: the lens drifts on its own until the cursor takes over (also on touch screens).
  useEffect(() => {
    if (active || reduced) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const s = (t - t0) / 1000;
      setPos({ x: 50 + Math.sin(s * 0.7) * 28, y: 48 + Math.sin(s * 1.1) * 18 });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, reduced]);

  const onMove = (e: ReactMouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    setActive(true);
    setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  const lens = "clamp(90px, 16vw, 190px)";
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setActive(false)}
      className="relative select-none cursor-none"
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        fetchPriority="high"
        className="w-full h-auto grayscale contrast-[0.9] brightness-105 border border-line shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)]"
      />
      {/* color layer, clipped to the lens */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        width={width}
        height={height}
        className="absolute inset-0 w-full h-auto pointer-events-none"
        style={{ clipPath: `circle(${lens} at ${pos.x}% ${pos.y}%)` }}
      />
      {/* orange tint + ring */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none mix-blend-multiply bg-accent/55"
        style={{ clipPath: `circle(${lens} at ${pos.x}% ${pos.y}%)` }}
      />
      <div
        aria-hidden="true"
        className="absolute pointer-events-none rounded-full border-2 border-accent -translate-x-1/2 -translate-y-1/2"
        style={{ left: `${pos.x}%`, top: `${pos.y}%`, width: `calc(${lens} * 2)`, height: `calc(${lens} * 2)` }}
      />
    </div>
  );
}

/* ---------- Statement: words light up one by one while scrolling ---------- */

export function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const [ref, p] = useScrollProgress<HTMLParagraphElement>("through", 0.45);
  const reduced = useReducedMotion();
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const on = reduced ? 1 : range(p, i / words.length, (i + 2) / words.length);
        return (
          <span
            key={i}
            className="inline-block transition-[opacity,transform] duration-150"
            style={{ opacity: lerp(0.18, 1, on), transform: `translateY(${lerp(0.25, 0, on)}em)` }}
          >
            {w}&nbsp;
          </span>
        );
      })}
    </p>
  );
}

/* ---------- Services: pinned image grows to full screen, then cards stack on top ---------- */

type Service = { n: string; title: string; desc: string };

export function StackedServices({ services, image }: { services: Service[]; image: string }) {
  const [ref, p] = useScrollProgress<HTMLDivElement>("sticky");
  const reduced = useReducedMotion();
  const t = reduced ? 1 : p;

  // 0 → 0.25: the image opens from a slanted shape to full bleed
  const open = range(t, 0, 0.25);
  const ix = lerp(22, 0, open);
  const iy = lerp(26, 0, open);
  const clip = `polygon(${ix}% ${iy + lerp(8, 0, open)}%, ${100 - ix}% ${iy}%, ${100 - ix}% ${100 - iy}%, ${ix}% ${100 - iy - lerp(6, 0, open)}%)`;

  // 0.3 → 0.95: one card per slice
  const slice = 0.65 / services.length;
  const cardP = services.map((_, i) => range(t, 0.3 + i * slice, 0.3 + (i + 0.8) * slice));
  const current = cardP.reduce((acc, v, i) => (v > 0.5 ? i : acc), -1);

  return (
    <div ref={ref} className={reduced ? "" : "relative h-[320vh]"}>
      <div className={`${reduced ? "" : "sticky top-0"} h-[100svh] min-h-[560px] overflow-hidden bg-paper`}>
        <div className="absolute inset-0" style={{ clipPath: clip }}>
          <img src={image} alt="" aria-hidden="true" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-ink/45" />
        </div>

        <div
          className="absolute top-6 left-5 sm:left-8 transition-opacity duration-300"
          style={{ opacity: range(t, 0.12, 0.25) }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/85 flex items-center gap-2">
            <span aria-hidden="true">✦</span> Qué hago
          </p>
        </div>

        <ol className="absolute left-5 sm:left-12 top-1/2 -translate-y-1/2 w-[min(86vw,380px)] h-[min(70svh,440px)]">
          {services.map((s, i) => {
            const c = reduced ? 1 : cardP[i];
            const rot = [-4, 3, -2, 2][i % 4];
            const under = current > i ? 1 : 0;
            return (
              <li
                key={s.n}
                className="absolute inset-x-0 bg-accent text-white p-6 sm:p-7 flex flex-col shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] border border-white/10"
                style={{
                  top: reduced ? 0 : `${i * 44}px`,
                  bottom: reduced ? "auto" : `${(services.length - 1 - i) * 0}px`,
                  height: reduced ? "auto" : `calc(100% - ${i * 44}px)`,
                  position: reduced ? "relative" : "absolute",
                  marginBottom: reduced ? "1rem" : 0,
                  opacity: clamp(c * 4),
                  transform: reduced
                    ? "none"
                    : `translateY(${lerp(110, 0, c)}%) rotate(${lerp(rot * 2.5, rot, c)}deg)`,
                  filter: under ? "brightness(0.92)" : "none",
                }}
              >
                <span className="font-mono text-sm">{s.n}.</span>
                <h3 className="text-3xl sm:text-4xl font-bold tracking-tight leading-none mt-1">{s.title}</h3>
                <p className="text-white/90 leading-relaxed mt-auto pt-6 text-sm sm:text-base">{s.desc}</p>
              </li>
            );
          })}
        </ol>

        {/* progress rail */}
        <div className="absolute right-5 sm:right-10 top-1/2 -translate-y-1/2 flex flex-col items-center gap-6" aria-hidden="true">
          <span className="absolute inset-y-0 w-px bg-white/40" />
          {services.map((s, i) => (
            <span
              key={s.n}
              className={`relative w-3 h-3 transition-colors duration-300 ${
                current >= i ? "bg-accent" : "bg-white/70"
              }`}
            />
          ))}
        </div>

        {/* slanted marks, bottom right */}
        <div className="absolute right-0 bottom-0 flex gap-3 pointer-events-none" aria-hidden="true" style={{ opacity: open }}>
          <span className="w-16 sm:w-24 h-28 sm:h-40 bg-paper [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
          <span className="w-16 sm:w-24 h-28 sm:h-40 bg-paper [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
        </div>
      </div>
    </div>
  );
}

/* ---------- Project list: a tilted preview follows the cursor over rows that have an image ---------- */

export function HoverPreview({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [img, setImg] = useState<string | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, vx: 0 });
  const last = useRef(0);

  const onMove = (e: ReactMouseEvent) => {
    const row = (e.target as HTMLElement).closest<HTMLElement>("[data-preview]");
    setImg(row?.dataset.preview || null);
    const r = ref.current!.getBoundingClientRect();
    const vx = e.clientX - last.current;
    last.current = e.clientX;
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top, vx: clamp(vx, -25, 25) });
  };

  return (
    <div ref={ref} className="relative" onMouseMove={onMove} onMouseLeave={() => setImg(null)}>
      {children}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute z-20 w-80 -translate-x-1/2 -translate-y-1/2 transition-[opacity,scale] duration-300 ease-out"
        style={{
          left: pos.x,
          top: pos.y,
          opacity: img ? 1 : 0,
          scale: img ? "1" : "0.85",
          rotate: `${4 + pos.vx * 0.4}deg`,
        }}
      >
        {img && <img src={img} alt="" className="w-full h-auto border border-line shadow-2xl" />}
      </div>
    </div>
  );
}

/* ---------- Footer wordmark: rises as the footer scrolls in ---------- */

export function RisingWordmark({ children }: { children: ReactNode }) {
  const [ref, p] = useScrollProgress<HTMLDivElement>("through", 0.6);
  const reduced = useReducedMotion();
  const t = reduced ? 1 : p;
  return (
    <div ref={ref} className="overflow-hidden">
      <div style={{ transform: `translateY(${lerp(60, 0, t)}%)`, opacity: lerp(0.2, 1, t) }}>{children}</div>
    </div>
  );
}
