"use client";

import { useEffect, useRef } from "react";

const DESKTOP_RADIUS = 235;
const MOBILE_RADIUS = 150;

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Notes", href: "#notes" },
];

export default function GlassHero() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const revealRef = useRef<HTMLDivElement | null>(null);

  // raw + smoothed pointer state, kept entirely outside React render cycle
  const raw = useRef({ x: -999, y: -999 });
  const smoothed = useRef({ x: -999, y: -999 });
  const currentRadius = useRef(0);
  const targetRadius = useRef(0);
  const isActive = useRef(false); // mouse-hover or touch-down
  const frameId = useRef<number | null>(null);
  const reducedMotion = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotion.current = mq.matches;
    const onChange = () => {
      reducedMotion.current = mq.matches;
    };
    mq.addEventListener("change", onChange);

    const el = revealRef.current;

    const tick = () => {
      const posFactor = reducedMotion.current ? 1 : 0.14;
      const radiusFactor = reducedMotion.current ? 1 : 0.12;

      smoothed.current.x += (raw.current.x - smoothed.current.x) * posFactor;
      smoothed.current.y += (raw.current.y - smoothed.current.y) * posFactor;
      currentRadius.current +=
        (targetRadius.current - currentRadius.current) * radiusFactor;

      if (el) {
        el.style.setProperty("--reveal-x", `${smoothed.current.x}px`);
        el.style.setProperty("--reveal-y", `${smoothed.current.y}px`);
        el.style.setProperty("--reveal-radius", `${currentRadius.current}px`);
      }

      frameId.current = requestAnimationFrame(tick);
    };

    frameId.current = requestAnimationFrame(tick);

    return () => {
      mq.removeEventListener("change", onChange);
      if (frameId.current !== null) cancelAnimationFrame(frameId.current);
    };
  }, []);

  const isDesktopViewport = () =>
    typeof window !== "undefined" && window.innerWidth >= 768;

  const setPointFromEvent = (e: React.PointerEvent) => {
    const bounds = stageRef.current?.getBoundingClientRect();
    if (!bounds) return;
    raw.current.x = e.clientX - bounds.left;
    raw.current.y = e.clientY - bounds.top;
  };

  const handlePointerEnter = (e: React.PointerEvent) => {
    setPointFromEvent(e);
    if (e.pointerType === "mouse") {
      isActive.current = true;
      targetRadius.current = DESKTOP_RADIUS;
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    setPointFromEvent(e);
    if (e.pointerType === "mouse" && isActive.current) {
      targetRadius.current = DESKTOP_RADIUS;
    }
  };

  const handlePointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") {
      isActive.current = false;
      targetRadius.current = 0;
    }
  };

  const handleTouchStart = (e: React.PointerEvent) => {
    if (e.pointerType !== "touch" && e.pointerType !== "pen") return;
    isActive.current = true;
    setPointFromEvent(e);
    targetRadius.current = isDesktopViewport() ? DESKTOP_RADIUS : MOBILE_RADIUS;
  };

  const handleTouchEnd = (e: React.PointerEvent) => {
    if (e.pointerType !== "touch" && e.pointerType !== "pen") return;
    isActive.current = false;
    targetRadius.current = 0;
  };

  return (
    <main>
      <div
        ref={stageRef}
        className="relative h-[100svh] w-full overflow-hidden bg-[var(--color-mist)]"
        onPointerEnter={(e) => {
          handlePointerEnter(e);
          handleTouchStart(e);
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={(e) => {
          handlePointerLeave(e);
          handleTouchEnd(e);
        }}
        onPointerDown={handleTouchStart}
        onPointerUp={handleTouchEnd}
        onPointerCancel={handleTouchEnd}
      >
        {/* 1 — base portrait */}
        <div
          aria-hidden="true"
          className="anim-portrait absolute inset-0 bg-center bg-no-repeat bg-cover"
          style={{ backgroundImage: "url(/images/Base_image_desktop.png)" }}
        />

        {/* 2 — reveal portrait, radial-masked to cursor / touch point */}
        <div
          ref={revealRef}
          aria-hidden="true"
          className="absolute inset-0 bg-center bg-no-repeat bg-cover"
          style={{
            backgroundImage: "url(/images/Reveal_image_desktop.png)",
            WebkitMaskImage:
              "radial-gradient(circle var(--reveal-radius) at var(--reveal-x) var(--reveal-y), black 60%, transparent 100%)",
            maskImage:
              "radial-gradient(circle var(--reveal-radius) at var(--reveal-x) var(--reveal-y), black 60%, transparent 100%)",
          }}
        />

        {/* 3 — technical grid + large circle */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <svg
            className="absolute inset-0 h-full w-full opacity-[0.14]"
            preserveAspectRatio="none"
          >
            <defs>
              <pattern
                id="tech-grid"
                width="64"
                height="64"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 64 0 L 0 0 0 64"
                  fill="none"
                  stroke="var(--color-ink)"
                  strokeWidth="0.6"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#tech-grid)" />
          </svg>
          <svg
            className="absolute right-[-8vw] top-1/2 h-[62vw] w-[62vw] max-h-[720px] max-w-[720px] -translate-y-1/2 opacity-[0.16]"
            viewBox="0 0 100 100"
          >
            <circle
              cx="50"
              cy="50"
              r="49"
              fill="none"
              stroke="var(--color-signal)"
              strokeWidth="0.35"
            />
            <circle
              cx="50"
              cy="50"
              r="34"
              fill="none"
              stroke="var(--color-ink)"
              strokeWidth="0.25"
            />
          </svg>
        </div>

        {/* 4 — headline + copy */}
        <div className="pointer-events-none absolute inset-0">
          <h1
            className="anim-line font-display pointer-events-none absolute font-light text-[var(--color-ink)]"
            style={{
              top: "34%",
              left: "max(5.6vw, 2rem)",
              fontSize: "clamp(5.4rem, 6.2vw, 6.8rem)",
              lineHeight: 0.93,
              letterSpacing: "-0.085em",
              animationDelay: "0.35s",
            }}
          >
            <span className="block">Building</span>
            <span className="block" style={{ animationDelay: "0.5s" }}>
              Intelligence
            </span>
            <span className="block">From Data.</span>
          </h1>

          <div
            className="anim-rise absolute max-w-sm"
            style={{
              left: "max(5.6vw, 2rem)",
              bottom: "max(4rem, 6vh)",
              animationDelay: "0.75s",
            }}
          >
            <p className="mb-5 text-sm leading-relaxed text-[var(--color-steel)] sm:text-base">
              I build ML models, experiment with how machines understand data,
              and share what I learn along the way.
            </p>
            <a
              href="#projects"
              className="pointer-events-auto inline-flex min-h-[44px] items-center rounded-full border border-[var(--color-ink)]/15 bg-[var(--color-ink)] px-6 text-sm font-medium text-[var(--color-porcelain)] transition-colors hover:bg-[var(--color-signal)]"
            >
              Explore my work
            </a>
          </div>

          <div
            className="anim-rise font-mono absolute hidden text-right text-[0.68rem] leading-relaxed tracking-[0.18em] text-[var(--color-steel)] sm:block"
            style={{
              right: "max(5.6vw, 2rem)",
              bottom: "max(4rem, 6vh)",
              animationDelay: "0.9s",
            }}
          >
            <p>LEARNING IN PUBLIC</p>
            <p>ONE MODEL AT A TIME</p>
          </div>
        </div>

        {/* 5 — navigation */}
        <header
          className="anim-nav absolute inset-x-0 top-0 z-10"
          style={{ paddingTop: "max(2.5rem, env(safe-area-inset-top))" }}
        >
          <nav
            className="flex items-center justify-between"
            style={{ paddingInline: "max(5.6vw, 2rem)" }}
            aria-label="Primary"
          >
            <a
              href="#top"
              className="flex min-h-[44px] items-center gap-2.5 rounded-full"
              aria-label="Alex Rivera, home"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="14" cy="14" r="12.5" stroke="var(--color-ink)" strokeWidth="1.1" />
                <path
                  d="M14 5.5 L14 22.5 M5.5 14 L22.5 14"
                  stroke="var(--color-ink)"
                  strokeWidth="1.1"
                />
                <circle cx="14" cy="14" r="3.4" fill="var(--color-signal)" />
              </svg>
              <span className="font-display text-[1.02rem] font-medium tracking-tight text-[var(--color-ink)]">
                Sumit Kumar
              </span>
            </a>

            <ul className="hidden items-center gap-9 md:flex">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="flex min-h-[44px] items-center text-sm font-medium text-[var(--color-ink)]/75 transition-colors hover:text-[var(--color-ink)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="mailto:sumitsohal963@gmail.com"
              className="flex min-h-[44px] items-center rounded-full bg-[var(--color-ink)] px-5 text-sm font-medium text-[var(--color-porcelain)] transition-colors hover:bg-[var(--color-signal)]"
            >
              Let&rsquo;s talk
            </a>
          </nav>
        </header>
      </div>
    </main>
  );
}
