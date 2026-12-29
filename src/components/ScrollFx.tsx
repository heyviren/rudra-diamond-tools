"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One tiny client island that powers every scroll effect on the site
 * (no animation library, ~2 KB):
 *  - [data-reveal]   fades / slides elements in as they enter the viewport
 *  - [data-count]    counts numbers up when visible
 *  - [data-parallax] moves an element at a different speed while scrolling
 *  - [data-track]    exposes scroll progress through the element as --p (timeline line)
 *  - [data-spot]     mouse-follow spotlight on cards (--mx / --my)
 *  - top scroll-progress bar + html[data-scrolled] for the compact header
 *
 * Content is fully rendered in the HTML (good for SEO); elements are only
 * hidden for the reveal when JS has run, and nothing moves with reduced motion.
 */
export function ScrollFx() {
  const pathname = usePathname();

  useEffect(() => {
    // Tells the inline script in layout.tsx that reveals are running, so it keeps .fx on.
    (window as Window & { __fxReady?: boolean }).__fxReady = true;
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

    /* ---------- reveal on scroll ---------- */
    // Inner pages get reveals automatically for common blocks, without per-page markup.
    document
      .querySelectorAll<HTMLElement>(
        "main .section-head, main .card, main .pcard, main .scard, main .info-card, main .faq, main .split > *, main .pd > *, main .prose, main .form",
      )
      .forEach((el) => {
        if (!el.closest("[data-reveal]") && !el.querySelector("[data-reveal]")) el.setAttribute("data-reveal", "");
      });
    // Blocks taller than the screen are shown at once: on long pages (e.g. the legal texts)
    // the observer's 12% threshold can be more than a phone screen, so they would never appear.
    document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((el) => {
      if (el.offsetHeight > window.innerHeight * 1.5) el.classList.add("is-in");
    });
    const reveals = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
    if (reduce || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-in"));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
      );
      reveals.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    /* ---------- number counters ---------- */
    if (!reduce && "IntersectionObserver" in window) {
      const cio = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            const el = e.target as HTMLElement;
            cio.unobserve(el);
            const target = Number(el.dataset.count);
            if (!Number.isFinite(target)) continue;
            const start = performance.now();
            const dur = 1600;
            const tick = (now: number) => {
              const t = Math.min(1, (now - start) / dur);
              const eased = 1 - Math.pow(1 - t, 3);
              el.textContent = String(Math.round(target * eased));
              if (t < 1) requestAnimationFrame(tick);
            };
            el.textContent = "0";
            requestAnimationFrame(tick);
          }
        },
        { threshold: 0.6 },
      );
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => cio.observe(el));
      cleanups.push(() => cio.disconnect());
    }

    /* ---------- scroll-linked effects ---------- */
    const bar = document.querySelector<HTMLElement>(".scroll-progress");
    const parallax = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    const tracks = Array.from(document.querySelectorAll<HTMLElement>("[data-track]"));
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const max = root.scrollHeight - vh;
      bar?.style.setProperty("--p", String(max > 0 ? y / max : 0));
      root.toggleAttribute("data-scrolled", y > 40);
      if (!reduce) {
        for (const el of parallax) {
          const r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) continue;
          const speed = parseFloat(el.dataset.parallax || "0.12");
          el.style.setProperty("--py", `${((r.top + r.height / 2 - vh / 2) * -speed).toFixed(1)}px`);
        }
      }
      for (const el of tracks) {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
        el.style.setProperty("--p", p.toFixed(3));
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    });

    /* ---------- card spotlight ---------- */
    const onMove = (e: PointerEvent) => {
      const t = (e.target as Element | null)?.closest?.<HTMLElement>("[data-spot]");
      if (!t) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty("--mx", `${e.clientX - r.left}px`);
      t.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    cleanups.push(() => document.removeEventListener("pointermove", onMove));

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return <div className="scroll-progress" aria-hidden="true" />;
}
