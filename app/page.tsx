"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import BookIntro from "@/components/BookIntro";
import Hero from "@/components/Hero";
import SaveTheDate from "@/components/SaveTheDate";
import Festivities from "@/components/Festivities";
import Story from "@/components/Story";
import { Closing, Location, Reception } from "@/components/Sections";
import { Arrow, Garland, Ganesh, PetalRain, Rose } from "@/components/Ornaments";
import {
  captions,
  photoName,
  photoSrc,
} from "@/lib/data";

const HERO_FILE = "z (10).jpeg";

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T | undefined> {
  return Promise.race([promise, new Promise<undefined>((resolve) => window.setTimeout(() => resolve(undefined), ms))]);
}

export default function Home() {
  const [ready, setReady] = useState(false);
  const [opened, setOpened] = useState(false);
  const [available, setAvailable] = useState<Set<string>>(new Set());
  const [musicOn, setMusicOn] = useState(false);
  const [audioBroken, setAudioBroken] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const invitation = useRef<HTMLDivElement>(null);
  const fadeTimer = useRef(0);
  const heroReady = useRef(false);

  const heroSrc = available.has(photoName(HERO_FILE)) ? photoSrc(HERO_FILE) : "/story/hero.svg";

  const photos = useMemo(
    () =>
      Array.from(available, (filename, index) => ({
        src: `/story/${encodeURIComponent(filename)}`,
        caption: captions[index % captions.length],
      })),
    [available],
  );

  /* preload everything the first screen needs, behind the loader */
  useEffect(() => {
    let alive = true;
    const run = async () => {
      let manifest: string[] = [];
      try {
        const response = await fetch("/story/manifest.json", { cache: "no-store" });
        if (response.ok) {
          const data = (await response.json()) as unknown;
          if (Array.isArray(data)) manifest = data.filter((item): item is string => typeof item === "string");
        }
      } catch {
        manifest = [];
      }
      if (!alive) return;
      const shuffled = [...new Set(manifest)];
      for (let index = shuffled.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
      }
      const set = new Set(shuffled);
      setAvailable(set);

      const hero = manifest.includes(photoName(HERO_FILE)) ? photoSrc(HERO_FILE) : "/story/hero.svg";
      const image = new Image();
      image.src = hero;
      await withTimeout(image.decode().catch(() => undefined), 4200);

      await withTimeout(document.fonts.ready.then(() => undefined).catch(() => undefined), 2500);

      const audio = audioRef.current;
      if (audio) {
        audio.load();
        await withTimeout(
          new Promise<void>((resolve) => {
            if (audio.readyState >= 2) return resolve();
            const done = () => resolve();
            audio.addEventListener("canplaythrough", done, { once: true });
            audio.addEventListener("error", done, { once: true });
            window.setTimeout(done, 3200);
          }),
          3400,
        );
      }

      const firstFrames = manifest.slice(0, 4).map((name) => {
        const pre = new Image();
        pre.src = `/story/${encodeURIComponent(name)}`;
        return pre.decode().catch(() => undefined);
      });
      await withTimeout(Promise.all(firstFrames), 2000);

      if (!alive) return;
      heroReady.current = true;
      setReady(true);
    };
    void run();
    const safety = window.setTimeout(() => setReady(true), 9000);
    return () => {
      alive = false;
      window.clearTimeout(safety);
    };
  }, []);

  /* lock the page while the book is closed */
  useEffect(() => {
    document.body.classList.toggle("is-locked", !opened);
    return () => document.body.classList.remove("is-locked");
  }, [opened]);

  /* soft scroll reveals + parallax florals */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.target.classList.toggle("in-view", entry.isIntersecting));
      },
      { rootMargin: "140px 0px 140px 0px", threshold: 0.06 },
    );
    document.querySelectorAll(".reveal-section, .hero-page").forEach((section) => observer.observe(section));

    const shell = invitation.current;
    let raf = 0;
    let lastY = window.scrollY;
    let tilt = 0;
    const onScroll = () => {
      if (raf || !shell) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const y = Math.min(window.scrollY, 2400);
        const delta = y - lastY;
        lastY = y;
        tilt = Math.max(-2.6, Math.min(2.6, tilt + delta * 0.06));
        shell.style.setProperty("--parallax", `${y * -0.045}px`);
        shell.style.setProperty("--garland-tilt", `${tilt.toFixed(2)}deg`);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const settle = window.setInterval(() => {
      if (!shell || Math.abs(tilt) < 0.05) return;
      tilt *= 0.72;
      shell.style.setProperty("--garland-tilt", `${tilt.toFixed(2)}deg`);
    }, 90);
    onScroll();
    return () => {
      observer.disconnect();
      window.clearInterval(settle);
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const startMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      window.clearInterval(fadeTimer.current);
      audio.volume = 0;
      await audio.play();
      setMusicOn(true);
      let volume = 0;
      fadeTimer.current = window.setInterval(() => {
        volume = Math.min(0.18, volume + 0.012);
        audio.volume = volume;
        if (volume >= 0.18) window.clearInterval(fadeTimer.current);
      }, 140);
    } catch {
      setMusicOn(false);
      setAudioBroken(true);
    }
  }, []);

  const openBook = () => {
    if (!ready || opened) return;
    setOpened(true);
    void startMusic();
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio || audioBroken) return;
    if (musicOn) {
      window.clearInterval(fadeTimer.current);
      audio.pause();
      setMusicOn(false);
    } else {
      await startMusic();
    }
  };

  useEffect(() => () => window.clearInterval(fadeTimer.current), []);

  return (
    <main className="invite-shell">
      <audio ref={audioRef} src="/wedding-song.mp3" loop preload="auto" onError={() => setAudioBroken(true)} />

      <div className={`preloader ${ready ? "preloader-out" : ""}`} aria-live="polite" aria-hidden={ready}>
        <div className="loader-seal">
          <span className="ring" />
          <Ganesh />
        </div>
        <p>Ek khoobsurat kahaani taiyaar ho rahi hai</p>
        <span className="loader-line"><i /></span>
      </div>

      <BookIntro ready={ready} opened={opened} onOpen={openBook} />

      <div ref={invitation} className={`invitation ${opened ? "invitation-visible" : ""}`}>
        <span className="edge-rose edge-left" aria-hidden="true"><Rose /></span>
        <span className="edge-rose edge-right" aria-hidden="true"><Rose tone="blush" /></span>
        <Garland />
        <PetalRain />

        <Hero active={opened && ready} heroSrc={heroSrc} />
        <SaveTheDate active={opened} />
        <Festivities active={opened} />
        <Story photos={photos} />
        <Reception />
        <Location />
        <Closing />

        <button
          className={`music-toggle ${musicOn ? "music-active" : ""}`}
          onClick={toggleMusic}
          aria-label={audioBroken ? "Music will be added soon" : musicOn ? "Pause wedding music" : "Play wedding music"}
          aria-pressed={musicOn}
        >
          <span className="music-disc">
            <span className="music-bars" aria-hidden="true"><i /><i /><i /><i /></span>
          </span>
          <span className="music-label">{audioBroken ? "Music soon" : musicOn ? "Pause" : "Play music"}</span>
        </button>

        <a className="back-top" href="#home" aria-label="Back to the beginning"><Arrow direction="left" /></a>
      </div>
    </main>
  );
}
