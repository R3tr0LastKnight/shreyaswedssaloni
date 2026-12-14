"use client";

import { useRef } from "react";
import { Ganesh, Rose } from "./Ornaments";

type Props = {
  ready: boolean;
  opened: boolean;
  onOpen: () => void;
};

export default function BookIntro({ ready, opened, onOpen }: Props) {
  const scene = useRef<HTMLDivElement>(null);
  const book = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (opened || event.pointerType !== "mouse") return;
    const el = scene.current;
    const cover = book.current;
    if (!el || !cover) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--mx", x.toFixed(3));
    el.style.setProperty("--my", y.toFixed(3));
    cover.style.setProperty("--tiltY", `${(-12 + x * 12).toFixed(2)}deg`);
    cover.style.setProperty("--tiltX", `${(7 - y * 9).toFixed(2)}deg`);
  };

  const resetTilt = () => {
    const el = scene.current;
    const cover = book.current;
    if (!el || !cover) return;
    el.style.setProperty("--mx", "0");
    el.style.setProperty("--my", "0");
    cover.style.setProperty("--tiltY", "-12deg");
    cover.style.setProperty("--tiltX", "7deg");
  };

  return (
    <div
      ref={scene}
      className={`book-scene ${opened ? "book-opened" : ""}`}
      aria-hidden={opened}
      onPointerMove={handleMove}
      onPointerLeave={resetTilt}
    >
      <span className="book-rose rose-back-left"><Rose tone="blush" /></span>
      <span className="book-rose rose-back-right"><Rose /></span>

      <div className="book-stage">
        <div
          ref={book}
          className="book"
          role="button"
          tabIndex={opened ? -1 : 0}
          aria-label="Open the wedding invitation of Shreyas and Saloni"
          onClick={onOpen}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              onOpen();
            }
          }}
        >
          <div className="book-pages" aria-hidden="true" />
          <div className="book-inner" aria-hidden="true">
            <Ganesh />
            <p>Shubh Vivah</p>
            <h3>Shreyas<br/>&amp;<br/>Saloni</h3>
            <span className="inner-date">18 · 01 · 2027 · Nagpur</span>
          </div>
          <div className="book-cover">
            <span className="cover-spine" aria-hidden="true"><i/><i/><i/></span>
            <div className="cover-face">
              <span className="cover-corner cc-tl" aria-hidden="true" />
              <span className="cover-corner cc-tr" aria-hidden="true" />
              <span className="cover-corner cc-bl" aria-hidden="true" />
              <span className="cover-corner cc-br" aria-hidden="true" />
              <div className="cover-top">
                <Ganesh />
                <span className="cover-kicker">The wedding of</span>
              </div>
              <span className="cover-title">Shreyas <i>&amp;</i><br/>Saloni</span>
              <div className="cover-top" style={{ gap: 9 }}>
                <span className="cover-rule" />
                <span className="cover-date">18 · 01 · 2027</span>
                <span className="cover-sub">Mangli Lake Farm, Nagpur</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="book-cta">
        <p className={`tap-prompt ${ready ? "" : "is-loading"}`}>
          {ready ? "Tap the book to open" : "Preparing your invitation"}
        </p>
        <span className="book-note">A celebration of love &amp; togetherness</span>
        <span className="book-hint">Shahu &amp; Jais families</span>
      </div>

      <span className="book-rose rose-front-left"><Rose /></span>
      <span className="book-rose rose-front-right"><Rose tone="blush" /></span>
    </div>
  );
}
