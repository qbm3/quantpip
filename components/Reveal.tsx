"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Fades sections in the first time they are scrolled to. Add data-reveal to a block to include it.
 * Only blocks that start below the screen are hidden, so nothing waits on this script to be read.
 */
export function Reveal() {
  const path = usePathname();
  useEffect(() => {
    const below = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    below.forEach((el) => (el.dataset.reveal = "wait"));
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        (entry.target as HTMLElement).dataset.reveal = "in";
        observer.unobserve(entry.target);
      }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    below.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [path]);
  return null;
}
