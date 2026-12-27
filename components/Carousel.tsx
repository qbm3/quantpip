"use client";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "./Button";

export type Slide = { title: string; text: string; action: string; href: string; image: StaticImageData; alt: string };

/**
 * The opening carousel. It moves on by itself every seven seconds and waits while someone is
 * pointing at it, tabbing through it or has pressed pause. It never moves by itself for people who ask for less motion.
 */
export function Carousel({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const startX = useRef<number | null>(null);
  const go = (to: number) => setActive((to + slides.length) % slides.length);

  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true); }, []);

  return (
    <section
      className="carousel" aria-roledescription="carousel" aria-label="What you can do with Quantpip"
      data-paused={paused || waiting}
      onPointerEnter={(e) => e.pointerType === "mouse" && setWaiting(true)}
      onPointerLeave={() => setWaiting(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setWaiting(true)}
      onBlur={() => setWaiting(false)}
      onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const moved = e.changedTouches[0].clientX - (startX.current ?? 0);
        if (Math.abs(moved) > 48) go(active + (moved < 0 ? 1 : -1));
      }}
    >
      <div className="slides" aria-live={paused ? "polite" : "off"}>
        {slides.map((slide, i) => {
          const Title = i === 0 ? "h1" : "h2";
          return (
            <div className="slide" key={slide.title} data-active={i === active} inert={i !== active} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`}>
              <div className="slide-copy">
                <Title>{slide.title}</Title>
                <p>{slide.text}</p>
                <div><Button href={slide.href}>{slide.action}</Button></div>
              </div>
              <div className="slide-photo"><Image src={slide.image} alt={slide.alt} priority={i === 0} loading={i === 0 ? undefined : "eager"} /></div>
            </div>
          );
        })}
      </div>
      <div className="carousel-controls">
        <div className="segments">
          {slides.map((slide, i) => (
            <button key={slide.title} type="button" aria-label={`Show slide ${i + 1}: ${slide.title}`} aria-current={i === active} onClick={() => go(i)}>
              <i key={i === active ? `on-${active}` : "off"} onAnimationEnd={() => go(active + 1)} />
            </button>
          ))}
        </div>
        <button type="button" className="round" onClick={() => setPaused(!paused)} aria-label={paused ? "Play the slides" : "Pause the slides"}>
          <svg viewBox="0 0 20 20" aria-hidden="true">{paused ? <path d="M6.5 4v12l9.5-6z" /> : <path d="M6 4h3v12H6zM11 4h3v12h-3z" />}</svg>
        </button>
        <button type="button" className="round" onClick={() => go(active - 1)} aria-label="Previous slide"><svg viewBox="0 0 20 20" aria-hidden="true"><path className="stroke" d="M12 4.5 6.5 10l5.5 5.5" /></svg></button>
        <button type="button" className="round" onClick={() => go(active + 1)} aria-label="Next slide"><svg viewBox="0 0 20 20" aria-hidden="true"><path className="stroke" d="M8 4.5 13.5 10 8 15.5" /></svg></button>
      </div>
    </section>
  );
}
