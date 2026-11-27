"use client";

import { useEffect, useLayoutEffect } from "react";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function ScrollEffects() {
  useIsomorphicLayoutEffect(() => {
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduceMotion) return;

    const root = document.documentElement;
    root.classList.add("reveal-ready");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -7% 0px" },
    );

    const observed = new WeakSet();
    const observeReveals = () => {
      document.querySelectorAll("[data-reveal]").forEach((element) => {
        if (observed.has(element) || element.classList.contains("is-revealed")) return;
        observed.add(element);
        revealObserver.observe(element);
      });
    };

    let parallaxItems = [];
    const collectParallax = () => {
      parallaxItems = Array.from(document.querySelectorAll("[data-parallax]"));
    };

    let frame = 0;
    const updateParallax = () => {
      frame = 0;
      const viewport = window.innerHeight || 1;
      parallaxItems = parallaxItems.filter((element) => element.isConnected);

      parallaxItems.forEach((element) => {
        const strength = Number.parseFloat(element.dataset.parallax) || 18;
        const rect = element.getBoundingClientRect();
        const distance = rect.top + rect.height / 2 - viewport / 2;
        const offset = Math.max(-strength, Math.min(strength, (-distance / viewport) * strength * 2));
        element.style.setProperty("--parallax-y", `${offset.toFixed(2)}px`);
      });
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateParallax);
    };

    observeReveals();
    collectParallax();
    updateParallax();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    let mutationFrame = 0;
    const mutationObserver = new MutationObserver(() => {
      if (mutationFrame) return;
      mutationFrame = window.requestAnimationFrame(() => {
        mutationFrame = 0;
        observeReveals();
        collectParallax();
        updateParallax();
      });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      revealObserver.disconnect();
      mutationObserver.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      if (mutationFrame) window.cancelAnimationFrame(mutationFrame);
      root.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
