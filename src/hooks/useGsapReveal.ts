"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Fade + slide up a container's children on scroll.
 * Returns a ref to attach to the wrapper element.
 */
export function useStaggerReveal<T extends HTMLElement>(
  options: {
    y?: number;
    duration?: number;
    stagger?: number;
    delay?: number;
    start?: string;
    childSelector?: string;
  } = {}
) {
  const ref = useRef<T>(null);
  const {
    y = 40,
    duration = 0.7,
    stagger = 0.12,
    delay = 0,
    start = "top 88%",
    childSelector = ":scope > *",
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const children = Array.from(el.querySelectorAll(childSelector));
    if (!children.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        children,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          stagger,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [y, duration, stagger, delay, start, childSelector]);

  return ref;
}

/**
 * Simple fade + slide for a single element on mount (no scroll).
 */
export function useFadeIn<T extends HTMLElement>(
  options: { y?: number; duration?: number; delay?: number } = {}
) {
  const ref = useRef<T>(null);
  const { y = 30, duration = 0.8, delay = 0 } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        { opacity: 1, y: 0, duration, delay, ease: "power3.out" }
      );
    }, el);
    return () => ctx.revert();
  }, [y, duration, delay]);

  return ref;
}
