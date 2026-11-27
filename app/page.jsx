"use client";

import { useEffect, useRef, useState } from "react";
import Petals from "../components/Petals";
import Envelope from "../components/Envelope";
import ScrollProgress from "../components/ScrollProgress";
import ScrollEffects from "../components/ScrollEffects";
import MusicToggle from "../components/MusicToggle";
import Hero from "../components/Hero";
import StoryDivider from "../components/StoryDivider";
import Polaroids from "../components/Polaroids";
import Letter from "../components/Letter";
import Counter from "../components/Counter";
import Question from "../components/Question";
import LovePage from "../components/LovePage";
import useAmbientMusic from "../components/useAmbientMusic";

const LOVE_STORAGE_KEY = "nam-huong:love-page-v1";
const TRANSITION_MS = 1450;

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [loveMode, setLoveMode] = useState(false);
  const [memoryMode, setMemoryMode] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [transitionFading, setTransitionFading] = useState(false);
  const [booted, setBooted] = useState(false);
  const transitionTimer = useRef(null);
  const music = useAmbientMusic();

  useEffect(() => {
    let saved = false;
    try {
      saved = window.localStorage.getItem(LOVE_STORAGE_KEY) === "1";
    } catch {
      // Storage can be unavailable in private mode; the story still works.
    }

    if (saved) {
      setAccepted(true);
      setLoveMode(true);
      setOpened(true);
    }

    setBooted(true);
  }, []);

  useEffect(() => {
    const shouldLock = !opened || loveMode || transitioning;
    document.body.style.overflow = shouldLock ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [opened, loveMode, transitioning]);

  useEffect(() => {
    if (!memoryMode) return;

    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "auto" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [memoryMode]);

  useEffect(() => {
    return () => {
      if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
    };
  }, []);

  const enterLoveMode = () => {
    if (loveMode || transitioning) return;

    try {
      window.localStorage.setItem(LOVE_STORAGE_KEY, "1");
    } catch {
      // The visual transition still works if storage is blocked.
    }

    music.playChime();

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    setTransitioning(true);
    setTransitionFading(false);

    transitionTimer.current = window.setTimeout(() => {
      setMemoryMode(false);
      setLoveMode(true);
      setTransitionFading(true);
      window.scrollTo({ top: 0, behavior: "auto" });

      transitionTimer.current = window.setTimeout(
        () => {
          transitionTimer.current = null;
          setTransitioning(false);
          setTransitionFading(false);
        },
        reduceMotion ? 0 : 380,
      );
    }, reduceMotion ? 80 : TRANSITION_MS);
  };

  const replayStory = () => {
    setLoveMode(false);
    setMemoryMode(true);
    setAccepted(true);
  };

  const backToLove = () => {
    setMemoryMode(false);
    setLoveMode(true);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleAccept = async () => {
    setAccepted(true);
    music.playChime();
    enterLoveMode();

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;

    try {
      const confetti = (await import("canvas-confetti")).default;
      const colors = ["#c94f5c", "#e88a95", "#cbb7e8", "#d9b382", "#fff8f2"];

      confetti({
        particleCount: 44,
        spread: 68,
        origin: { x: 0.5, y: 0.72 },
        colors,
        shapes: ["circle"],
        scalar: 1.15,
        ticks: 150,
        gravity: 0.85,
        disableForReducedMotion: true,
      });

      confetti({
        particleCount: 60,
        spread: 92,
        origin: { x: 0.5, y: 0.64 },
        colors,
        shapes: ["square", "circle"],
        scalar: 0.9,
        ticks: 170,
        gravity: 0.8,
      });
    } catch {
      // Confetti is a nice-to-have; the moment still works without it.
    }
  };

  if (!booted) {
    return (
      <div className="boot-screen" aria-hidden="true">
        <span className="boot-mark">
          N<span>♥</span>H
        </span>
        <span className="boot-heart">♥</span>
      </div>
    );
  }

  return (
    <>
      {!loveMode && <Petals />}

      {!opened && !loveMode && !memoryMode && (
        <Envelope onStarted={music.start} onOpened={() => setOpened(true)} />
      )}

      {!loveMode && (
        <main className={`story ${memoryMode ? "is-memory" : ""}`} inert={!opened}>
          <div className="story-ambience" aria-hidden="true">
            <span className="ambient-orb ambient-orb-1" />
            <span className="ambient-orb ambient-orb-2" />
            <span className="ambient-orb ambient-orb-3" />
          </div>

          {opened && <ScrollEffects key={memoryMode ? "memory" : "story"} />}
          <ScrollProgress />

          <Hero />
          <StoryDivider />
          <Polaroids />
          <StoryDivider delay={50} />
          <Letter />
          <StoryDivider delay={30} />
          <Counter />
          <StoryDivider delay={30} />
          <Question onAccept={handleAccept} />

          {accepted && <StoryDivider />}
          {memoryMode && (
            <button type="button" className="memory-return" onClick={backToLove}>
              <span aria-hidden="true">←</span>
              Về trang đếm ngày
            </button>
          )}
        </main>
      )}

      {loveMode && <LovePage onReplay={replayStory} onHeart={music.playChime} />}

      {opened && !transitioning && (
        <MusicToggle
          enabled={music.enabled}
          supported={music.supported}
          onToggle={music.toggle}
          tone={loveMode ? "night" : "day"}
        />
      )}

      {transitioning && (
        <div
          className={`love-transition ${transitionFading ? "is-fading" : ""}`}
          aria-hidden="true"
        >
          <span>♥</span>
        </div>
      )}
    </>
  );
}
