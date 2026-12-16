"use client";

import { useEffect, useState } from "react";
import { Arrow, Ganesh } from "./Ornaments";
import { bride, groom } from "@/lib/data";

export default function Hero({
  active,
  heroSrc,
}: {
  active: boolean;
  heroSrc: string;
}) {
  const [groomTyped, setGroomTyped] = useState("");
  const [brideTyped, setBrideTyped] = useState("");

  useEffect(() => {
    if (!active) return;
    let groomTimer = 0;
    let brideTimer = 0;
    let groomInterval = 0;
    let brideInterval = 0;

    groomTimer = window.setTimeout(() => {
      let i = 0;
      groomInterval = window.setInterval(() => {
        i += 1;
        setGroomTyped(groom.name.slice(0, i).split(" ")[0]);
        if (i >= groom.name.length) window.clearInterval(groomInterval);
      }, 74);
    }, 420);

    brideTimer = window.setTimeout(() => {
      let i = 0;
      brideInterval = window.setInterval(() => {
        i += 1;
        setBrideTyped(bride.name.slice(0, i).split(" ")[0]);
        if (i >= bride.name.length) window.clearInterval(brideInterval);
      }, 74);
    }, 1620);

    return () => {
      window.clearTimeout(groomTimer);
      window.clearTimeout(brideTimer);
      window.clearInterval(groomInterval);
      window.clearInterval(brideInterval);
    };
  }, [active]);

  const letters = (value: string) =>
    Array.from(value).map((letter, index) => (
      <i
        key={`${letter}-${index}`}
        className={letter === " " ? "space" : undefined}
      >
        {letter === " " ? "\u00a0" : letter}
      </i>
    ));

  return (
    <section className="hero-page" id="home">
      <div className="hero-inner">
        <div className="hero-arch">
          <img
            className="hero-photo"
            src={heroSrc}
            alt="A soft, dreamy portrait of Shreyas and Saloni"
            fetchPriority="high"
          />
          <div className="hero-content">
            <span className="arch-crest">
              <Ganesh />
            </span>
            <p className="hero-kicker">Together with their families</p>
            <h1 className="hero-names">
              <span className="hero-name mb-4" aria-label={groom.name}>
                {letters(groomTyped)}
              </span>
              <span
                className={`hero-parents ${active ? "fade-up" : "pre-fade"}`}
                style={{ animationDelay: ".15s" }}
              >
                Son of {groom.parents}
              </span>
              <span
                className={`hero-amp ${active ? "fade-up" : "pre-fade"}`}
                style={{ animationDelay: ".3s" }}
              >
                &amp;
              </span>
              <span
                className="hero-name hero-bride mb-4"
                aria-label={bride.name}
              >
                {letters(brideTyped)}
              </span>
              <span
                className={`hero-parents ${active ? "fade-up" : "pre-fade"}`}
                style={{ animationDelay: ".55s" }}
              >
                Daughter of {bride.parents}
              </span>
            </h1>
            <p
              className={`hero-invite ${active ? "fade-up" : "pre-fade"}`}
              style={{ animationDelay: ".8s" }}
            >
              Pyaar aur aashirvaad ke saath,
              <br />
              hum aapka swagat karte hain
            </p>
            <p
              className={`hero-date ${active ? "fade-up" : "pre-fade"}`}
              style={{ animationDelay: ".95s" }}
            >
              <i aria-hidden="true" />
              18 Jan 2027 <span aria-hidden="true">·</span> Nagpur
              <i aria-hidden="true" />
            </p>
          </div>
        </div>
      </div>
      <a
        className="scroll-cue"
        href="#save-date"
        aria-label="Scroll to the save the date"
      >
        <span>Scroll to explore</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
