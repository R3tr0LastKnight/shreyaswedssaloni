"use client";

import { useRef, useState } from "react";
import { Arrow, EventScene } from "./Ornaments";
import { functions, type FunctionItem } from "@/lib/data";

function Glyph({ scene }: { scene: FunctionItem["scene"] }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.3,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (scene) {
    case "mehendi":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M12 3c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10Z" />
          <path d="M12 8v9M9 12c1 1 2 1.5 3 1.5S14 13 15 12" />
        </svg>
      );
    case "haldi":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <circle cx="12" cy="12" r="3.2" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <path
              key={i}
              d={`M12 8.8 12 ${3.4 + (i % 2)}`}
              transform={`rotate(${i * 45} 12 12)`}
            />
          ))}
        </svg>
      );
    case "mayan":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M5 20V9h14v11M3 9h18M9 20v-6h6v6M8 9c0-3 2-5 4-5s4 2 4 5" />
          <path d="M12 4v2" />
        </svg>
      );
    case "sehra":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M4 13c2-5 5-7 8-7s6 2 8 7c-1 2-3 3-4 1-1 2-3 3-4 1-1 2-3 3-4 1-1 2-3 1-4-1Z" />
          <path d="M12 6c1-3 3-4 5-5M12 6C11 4 9 3 7 3" />
        </svg>
      );
    case "sangeet":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <circle cx="7" cy="17" r="3" />
          <circle cx="18" cy="15" r="2.4" />
          <path d="M10 17V6l10-3v12M10 9l10-3" />
        </svg>
      );
    case "carnival":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <circle cx="12" cy="11" r="6" />
          <path d="M12 5v12M6 11h12M7.8 6.8l8.4 8.4M16.2 6.8l-8.4 8.4M12 17l-3 4m3-4 3 4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M4 20h16M6 20V9h12v11M4 9l8-5 8 5M9 20v-6h6v6M12 7c0-2 1-3 2-4" />
          <path d="M12 14c-1.5 1-1.5 3 0 4 1.5-1 1.5-3 0-4Z" />
        </svg>
      );
  }
}

export default function Festivities({ active }: { active: boolean }) {
  const [current, setCurrent] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const scrollTo = (index: number) => {
    const next = (index + functions.length) % functions.length;
    setCurrent(next);
    const el = track.current;
    if (!el) return;
    const child = el.children[next] as HTMLElement | undefined;
    child?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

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

  return (
    <section
      className={`festivities-section reveal-section ${active ? "is-live" : ""}`}
      id="festivities"
    >
      <div className="section-title">
        <p className="eyebrow">Seven celebrations</p>
        <h2>Wedding Festivities</h2>
        <p className="section-note">Har pal ka apna ek rang</p>
      </div>

      <div className="festivity-shell">
        <div
          className="function-track"
          ref={track}
          onScroll={onScroll}
          tabIndex={0}
          role="region"
          aria-label="Wedding festivities carousel"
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
          {functions.map((item, index) => {
            const gap = index - current;
            const side = gap === 0 ? "center" : gap < 0 ? "left" : "right";
            return (
              <article
                key={item.name}
                className={`function-card ${index === current ? "is-active" : ""}`}
                data-side={Math.abs(gap) > 1 ? "far" : side}
                aria-roledescription="slide"
                aria-label={`${item.name}, ${item.day} ${item.date}, ${item.time} at ${item.place}`}
              >
                <div className="card-art">
                  <EventScene item={item} index={index} />
                  <span className="event-seal">
                    <Glyph scene={item.scene} />
                  </span>
                  <span className="card-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="card-art-title">
                    <span>
                      {item.day} · {item.date.replace(" 2027", "")}
                    </span>
                    <h3>{item.name}</h3>
                  </div>
                </div>
                <div className="card-body">
                  <p className="card-when">
                    {item.time} · {item.date}
                  </p>
                  <p className="card-place">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M12 22s7-7.1 7-13a7 7 0 1 0-14 0c0 5.9 7 13 7 13Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <circle cx="12" cy="9" r="2.25" fill="currentColor" />
                    </svg>
                    {item.place}
                  </p>
                  <div className="card-dress">
                    <span>Dress code</span>
                    <strong>{item.dress}</strong>
                    {item.swatch && (
                      <i
                        style={{ backgroundColor: item.swatch }}
                        title="Yellow — the colour of Haldi"
                      />
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="carousel-controls mt-4">
        <button
          onClick={() => scrollTo(current - 1)}
          aria-label="Previous celebration"
        >
          <Arrow direction="left" />
        </button>
        <span>
          {String(current + 1).padStart(2, "0")} <i>/</i>{" "}
          {String(functions.length).padStart(2, "0")}
        </span>
        <button
          onClick={() => scrollTo(current + 1)}
          aria-label="Next celebration"
        >
          <Arrow />
        </button>
      </div>

      <div
        className="carousel-dots"
        role="group"
        aria-label="Choose a celebration"
      >
        {functions.map((item, index) => (
          <button
            key={item.name}
            className={index === current ? "selected" : ""}
            onClick={() => scrollTo(index)}
            aria-label={`Show ${item.name}`}
            aria-pressed={index === current}
          />
        ))}
      </div>
    </section>
  );
}
