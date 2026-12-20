"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Arrow } from "./Ornaments";
import { captions } from "@/lib/data";
import Image from "next/image";
import imageKitLoader from "@/lib/imagekit-loader";

type Photo = { src: string };

export default function Story({ photos }: { photos: Photo[] }) {
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [isInView, setIsInView] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const photosPerGroup = Math.max(1, Math.ceil(photos.length / 7));
  const groupCount = Math.max(1, Math.ceil(photos.length / photosPerGroup));
  const currentGroup = Math.floor(current / photosPerGroup);

  useEffect(() => {
    setCurrent(0);
  }, [photos]);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.01 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateVisibility = () => setIsVisible(!document.hidden);
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () =>
      document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  const scrollTo = useCallback(
    (index: number) => {
      const next = (index + photos.length) % photos.length;
      setCurrent(next);
      const el = track.current;
      if (!el) return;
      const child = el.children[next] as HTMLElement | undefined;
      if (!child) return;
      const childLeft =
        child.getBoundingClientRect().left -
        el.getBoundingClientRect().left +
        el.scrollLeft;
      el.scrollTo({
        left: childLeft - (el.clientWidth - child.clientWidth) / 2,
        behavior: "smooth",
      });
    },
    [photos.length],
  );

  useEffect(() => {
    if (!photos.length || !autoplay || !isInView || !isVisible) return;
    const timer = window.setInterval(() => scrollTo(current + 1), 3000);
    return () => window.clearInterval(timer);
  }, [autoplay, current, isInView, isVisible, photos.length, scrollTo]);

  const onScroll = () => {
    if (frame.current) return;
    frame.current = window.requestAnimationFrame(() => {
      frame.current = 0;
      const el = track.current;
      if (!el) return;
      const center = el.scrollLeft + el.clientWidth / 2;
      let nearest = 0;
      let distance = Infinity;
      Array.from(el.children).forEach((child, index) => {
        const item = child as HTMLElement;
        const d = Math.abs(item.offsetLeft + item.offsetWidth / 2 - center);
        if (d < distance) {
          nearest = index;
          distance = d;
        }
      });
      setCurrent(nearest);
    });
  };

  useEffect(
    () => () => {
      if (frame.current) window.cancelAnimationFrame(frame.current);
    },
    [],
  );

  return (
    <section
      className={`story-section reveal-section ${isInView ? "in-view" : ""}`}
      id="our-story"
      ref={section}
    >
      <div className="section-title">
        <p className="eyebrow">Chapters of us</p>
        <h2>Our Story</h2>
        <p className="section-note">Little moments, forever wala pyaar</p>
      </div>

      <div className="story-topline">
        <span>Shreyas &amp; Saloni</span>
        <span>
          {photos.length
            ? `${String(current + 1).padStart(2, "0")} / ${photos.length}`
            : ""}
        </span>
      </div>

      {photos.length ? (
        <>
          <div className="story-shell">
            <div
              className="story-track"
              ref={track}
              onScroll={onScroll}
              tabIndex={0}
              role="region"
              aria-label="Our story photo carousel"
              onKeyDown={(event) => {
                if (event.key === "ArrowRight") {
                  event.preventDefault();
                  scrollTo(current + 1);
                }
                if (event.key === "ArrowLeft") {
                  event.preventDefault();
                  scrollTo(current - 1);
                }
              }}
            >
              {photos.map((photo, index) => (
                <figure
                  key={`${photo.src}-${index}`}
                  className={`story-card ${index === current ? "is-active" : ""}`}
                  aria-label={`Photograph ${index + 1} of ${photos.length}`}
                >
                  <div className="story-frame">
                    <span className="corner-tick tl" aria-hidden="true" />
                    <span className="corner-tick tr" aria-hidden="true" />
                    <span className="corner-tick bl" aria-hidden="true" />
                    <span className="corner-tick br" aria-hidden="true" />
                    <div className="story-image">
                      <Image
                        loader={imageKitLoader}
                        src={photo.src}
                        alt={`Shreyas and Saloni — moment ${index + 1}`}
                        width={1200}
                        height={1800}
                        sizes="(max-width: 640px) 85vw,(max-width: 1024px) 70vw,600px"
                        quality={75}
                        className="scale-[90%]"
                        loading={index < 3 ? "eager" : "lazy"}
                        decoding="async"
                      />
                    </div>
                  </div>
                  <figcaption>
                    <span>{captions[index % captions.length]}</span>
                    <i>{String(index + 1).padStart(2, "0")}</i>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="story-hint">Swipe to turn the pages of our story</div>

          <div className="story-controls">
            <button
              onClick={() => scrollTo(current - 1)}
              aria-label="Previous photograph"
            >
              <Arrow direction="left" />
            </button>
            <div
              className="story-dots"
              role="group"
              aria-label="Choose a photograph"
            >
              {Array.from({ length: groupCount }, (_, groupIndex) => {
                const firstPhoto = groupIndex * photosPerGroup;
                const lastPhoto = Math.min(
                  firstPhoto + photosPerGroup,
                  photos.length,
                );
                return (
                  <button
                    key={`group-${groupIndex}`}
                    className={groupIndex === currentGroup ? "selected" : ""}
                    onClick={() => scrollTo(firstPhoto)}
                    aria-label={`Photos ${firstPhoto + 1} to ${lastPhoto}`}
                    aria-pressed={groupIndex === currentGroup}
                  />
                );
              })}
            </div>
            <button
              onClick={() => scrollTo(current + 1)}
              aria-label="Next photograph"
            >
              <Arrow />
            </button>
            <button
              className="story-autoplay-toggle absolute right-6 bottom-32"
              onClick={() => setAutoplay((playing) => !playing)}
              aria-label={autoplay ? "Pause slideshow" : "Play slideshow"}
              aria-pressed={autoplay}
            >
              {autoplay ? (
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M5 3.5v9m6-9v9" />
                </svg>
              ) : (
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m5.5 3.5 7 4.5-7 4.5z" />
                </svg>
              )}
            </button>
          </div>

          <p className="story-footnote">
            A few of our favourite frames · {photos.length} memories
          </p>
        </>
      ) : (
        <p className="story-footnote">
          Add your photos to public/story and run npm run photos to fill this
          carousel.
        </p>
      )}
    </section>
  );
}
