"use client";

import { useEffect, useRef, useState } from "react";
import { Arrow, Ganesh, Rose } from "./Ornaments";
import {
  address,
  weddingDate,
  weddingISOEnd,
  weddingISODate,
} from "@/lib/data";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export default function SaveTheDate({ active }: { active: boolean }) {
  const [progress, setProgress] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [pulling, setPulling] = useState(false);
  const [now, setNow] = useState(0);
  const drag = useRef<{ start: number; moved: number } | null>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!active) return;
    setProgress(0);
    progressRef.current = 0;
    setRevealed(false);
  }, [active]);

  const distance = Math.max(0, weddingDate - (now || weddingDate));
  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);
  const secs = Math.floor((distance % 60000) / 1000);

  const endDrag = () => {
    if (!drag.current) return;
    const moved = drag.current.moved;
    drag.current = null;
    setPulling(false);
    if (progressRef.current > 0.38 || moved < 8) {
      setRevealed(true);
      setProgress(1);
      progressRef.current = 1;
    } else {
      setProgress(0);
      progressRef.current = 0;
    }
  };

  const calendar = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    "Shreyas & Saloni · Wedding",
  )}&dates=${weddingISODate}/${weddingISOEnd}&location=${encodeURIComponent(
    address,
  )}&details=${encodeURIComponent(
    "With the blessings of Ganesh ji, the Shahu & Jais families invite you to the wedding of Shreyas and Saloni.",
  )}`;

  return (
    <section className="save-section reveal-section" id="save-date">
      <div className="section-title">
        <p className="eyebrow">The auspicious date</p>
        <h2>Save the Date</h2>
        <p className="section-note">Ek din, jo hamesha yaad rahega</p>
      </div>

      <div
        className={`date-stage ${pulling ? "is-pulling" : ""} ${revealed ? "is-revealed" : ""}`}
        style={
          {
            "--reveal": revealed ? 1 : progress,
            "--pull": revealed ? 0 : progress,
          } as React.CSSProperties
        }
      >
        <div className="date-rod" aria-hidden="true" />
        <div className="date-shell">
          <div className="date-paper">
            <span className="scroll-corner corner-one">
              <Rose tone="blush" />
            </span>
            <span className="scroll-corner corner-two">
              <Rose tone="blush" />
            </span>
            <span className="scroll-corner corner-three">
              <Rose tone="blush" />
            </span>
            <span className="scroll-corner corner-four">
              <Rose tone="blush" />
            </span>
            <Ganesh />
            <p className="scroll-bless">With the blessings of Ganesh ji</p>
            <h3>
              Monday,
              <br />
              18 January 2027
            </h3>
            <span className="scroll-sub">Shubh Vivah</span>
            <span className="scroll-rule" aria-hidden="true">
              <i />
              <b />
              <i />
            </span>
            <span className="scroll-bless">Mangli Lake Farm · Nagpur</span>
          </div>
        </div>
        <div className="scroll-roll" aria-hidden="true" />
        <button
          className="tassel -right-8!"
          onPointerDown={(event) => {
            if (revealed) return;
            drag.current = { start: event.clientY, moved: 0 };
            setPulling(true);
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            const current = drag.current;
            if (!current) return;
            const delta = event.clientY - current.start;
            current.moved = Math.max(current.moved, Math.abs(delta));
            const next = clamp(delta / 72);
            progressRef.current = next;
            setProgress(next);
          }}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClick={() => {
            setRevealed(true);
            setProgress(1);
            progressRef.current = 1;
          }}
          aria-expanded={revealed}
          aria-label={
            revealed
              ? "Wedding date revealed"
              : "Pull the tassel to reveal the wedding date"
          }
        >
          <span className="tassel-line" aria-hidden="true" />
          <span className="tassel-bead" aria-hidden="true" />
          <span className="tassel-fringe" aria-hidden="true" />
          {!revealed && (
            <span className="pull-hint" aria-hidden="true">
              Pull gently
            </span>
          )}
        </button>
        {!revealed && (
          <span className="finger-hint -right-5!" aria-hidden="true">
            <svg viewBox="0 0 24 34">
              <path
                d="M9 16V5a2 2 0 0 1 4 0v9-3a2 2 0 0 1 4 0v4-2a2 2 0 0 1 4 0v8c0 5-3 8-8 8h-2c-3 0-5-2-7-5l-3-5a2 2 0 0 1 3-2l5 4"
                fill="#fbf6ed"
                stroke="#6e1f2f"
                strokeWidth="1.5"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </svg>
          </span>
        )}
      </div>
      <p className="scroll-instruction">
        {revealed
          ? "The date is set — we can't wait"
          : "Drag the tassel down, or tap it to unroll"}
      </p>

      <div className="countdown-row" aria-label="Countdown to the wedding">
        <div className="count-cell">
          <strong>{String(days).padStart(2, "0")}</strong>
          <span>Days</span>
        </div>
        <div className="count-cell">
          <strong>{String(hours).padStart(2, "0")}</strong>
          <span>Hours</span>
        </div>
        <div className="count-cell">
          <strong>{String(minutes).padStart(2, "0")}</strong>
          <span>Minutes</span>
        </div>
        <div className="count-cell">
          <strong>{String(secs).padStart(2, "0")}</strong>
          <span>Seconds</span>
        </div>
      </div>

      <a
        className="gold-button"
        href={calendar}
        target="_blank"
        rel="noreferrer"
      >
        Add to calendar <Arrow external />
      </a>
    </section>
  );
}
