"use client";
import { useEffect, useRef, useState } from "react";
import type { createRail } from "./scene";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * The rail with coins rolling along it. A still picture shows first, and the 3D version takes over once it has loaded.
 * It stops while it is off screen, and stays still for people who ask their device for less motion.
 */
export function Rail() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = box.current;
    const target = canvas.current;
    if (!el || !target) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let rail: ReturnType<typeof createRail> | undefined;
    let frame = 0;
    let seconds = 0;
    let before = 0;
    let visible = true;
    let stopped = false;

    const tick = (now: number) => {
      // A long gap, such as a hidden tab, never makes the coins jump. The first frame can be
      // stamped earlier than performance.now(), so time never runs backwards either.
      seconds += Math.min(Math.max(now - before, 0) / 1000, 0.05);
      before = now;
      rail?.draw(seconds);
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (!rail) return;
      if (visible && !still.matches) {
        before = performance.now();
        frame = requestAnimationFrame(tick);
      } else rail.draw(seconds);
    };
    const size = () => {
      if (!rail || !el.clientWidth) return;
      rail.resize(el.clientWidth, el.clientHeight, Math.min(devicePixelRatio, 2));
      rail.draw(seconds);
    };

    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    const sized = new ResizeObserver(size);

    import("./scene").then(({ createRail }) => {
      if (stopped) return;
      try {
        rail = createRail(target);
      } catch {
        return; // No 3D on this device: the still picture stays.
      }
      size();
      setReady(true);
      sized.observe(el);
      seen.observe(el);
      still.addEventListener("change", update);
    });

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      seen.disconnect();
      sized.disconnect();
      still.removeEventListener("change", update);
      rail?.dispose();
    };
  }, []);

  return (
    <div className="rail" ref={box} data-ready={ready} aria-hidden="true">
      <picture>
        <source media="(max-width: 759px)" srcSet={`${base}/images/rail-phone.webp`} />
        <img src={`${base}/images/rail.webp`} alt="" />
      </picture>
      <canvas ref={canvas} />
    </div>
  );
}
