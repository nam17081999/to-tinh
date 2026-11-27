"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Bản piano "Nơi Này Có Anh" — đặt file tại public/audio/noi-nay-co-anh-piano.mp3.
const MUSIC_SRC = "/audio/noi-nay-co-anh-piano.mp3";

// Nhạc vào đúng câu "Cầm tay anh, dựa vai anh..." (~giây 55 của bản gốc).
const MUSIC_START_SECONDS = 55;

const MUSIC_VOLUME = 0.55;
const FADE_MS = 1800;
const CHIME_FREQUENCIES = [659.25, 783.99, 987.77, 1318.51];

export default function useAmbientMusic() {
  const [enabled, setEnabled] = useState(false);
  const [supported, setSupported] = useState(true);
  const audioRef = useRef(null);
  const enabledRef = useRef(false);
  const mutedByUserRef = useRef(false);
  const startingRef = useRef(false);
  const positionedRef = useRef(false);
  const fadeFrameRef = useRef(null);
  const stopTimerRef = useRef(null);
  const chimeContextRef = useRef(null);

  const fadeTo = useCallback((audio, target, duration) => {
    if (fadeFrameRef.current) window.cancelAnimationFrame(fadeFrameRef.current);

    const from = audio.volume;
    const startedAt = performance.now();

    const tick = (now) => {
      const progress = duration > 0 ? Math.min(1, (now - startedAt) / duration) : 1;
      audio.volume = Math.min(1, Math.max(0, from + (target - from) * progress));

      if (progress < 1) {
        fadeFrameRef.current = window.requestAnimationFrame(tick);
      } else {
        fadeFrameRef.current = null;
      }
    };

    fadeFrameRef.current = window.requestAnimationFrame(tick);
  }, []);

  const seekToChorus = useCallback((audio) => {
    if (positionedRef.current) return;

    const duration = audio.duration;
    const start =
      Number.isFinite(duration) && duration > MUSIC_START_SECONDS + 8
        ? MUSIC_START_SECONDS
        : 0;

    if (start === 0) {
      positionedRef.current = true;
      return;
    }

    try {
      audio.currentTime = start;
    } catch {
      return;
    }

    if (Math.abs(audio.currentTime - start) < 1) positionedRef.current = true;
  }, []);

  const ensureAudio = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (audioRef.current) return audioRef.current;

    const audio = new Audio();
    audio.preload = "auto";
    audio.loop = false;
    audio.volume = 0;
    audio.setAttribute("playsinline", "");

    audio.addEventListener("loadedmetadata", () => {
      setSupported(true);
      seekToChorus(audio);
    });

    audio.addEventListener("canplay", () => {
      seekToChorus(audio);
    });

    audio.addEventListener("ended", () => {
      if (!enabledRef.current) return;
      positionedRef.current = false;
      seekToChorus(audio);
      audio.play().catch(() => {});
    });

    audio.addEventListener("error", () => {
      setSupported(false);
      enabledRef.current = false;
      setEnabled(false);
    });

    audio.src = MUSIC_SRC;
    audio.setAttribute("aria-hidden", "true");
    audio.style.display = "none";

    if (document.body) document.body.appendChild(audio);

    audioRef.current = audio;
    return audio;
  }, [seekToChorus]);

  const start = useCallback(async () => {
    if (startingRef.current || enabledRef.current) return;

    const audio = ensureAudio();
    if (!audio) return;

    if (stopTimerRef.current) {
      window.clearTimeout(stopTimerRef.current);
      stopTimerRef.current = null;
    }

    startingRef.current = true;

    if (audio.readyState === 0) {
      await new Promise((resolve) => {
        const done = () => {
          audio.removeEventListener("loadedmetadata", done);
          audio.removeEventListener("error", done);
          resolve();
        };
        audio.addEventListener("loadedmetadata", done);
        audio.addEventListener("error", done);
      });
    }

    if (!audio.paused) {
      startingRef.current = false;
      return;
    }

    seekToChorus(audio);

    try {
      await audio.play();
    } catch {
      startingRef.current = false;
      return;
    }

    startingRef.current = false;
    enabledRef.current = true;
    setEnabled(true);
    setSupported(true);
    fadeTo(audio, MUSIC_VOLUME, FADE_MS);
  }, [ensureAudio, fadeTo, seekToChorus]);

  const stop = useCallback(() => {
    enabledRef.current = false;
    mutedByUserRef.current = true;
    setEnabled(false);

    if (stopTimerRef.current) window.clearTimeout(stopTimerRef.current);

    const audio = audioRef.current;
    if (audio && !audio.paused) {
      fadeTo(audio, 0, 450);
      stopTimerRef.current = window.setTimeout(() => {
        stopTimerRef.current = null;
        if (!enabledRef.current) audio.pause();
      }, 470);
    }
  }, [fadeTo]);

  const toggle = useCallback(() => {
    if (enabledRef.current) {
      stop();
      return;
    }

    mutedByUserRef.current = false;
    start();
  }, [start, stop]);

  // Nhạc tự phát ở lần chạm đầu tiên (chạm phong bì hoặc chạm bất kỳ khi vào thẳng
  // trang đếm ngày). Trình duyệt chặn autoplay nếu không có thao tác của người dùng.
  useEffect(() => {
    const events = ["pointerdown", "keydown", "touchend"];
    const handler = (event) => {
      if (mutedByUserRef.current) return;
      if (event.target instanceof Element && event.target.closest(".music-toggle")) return;
      start();
    };

    events.forEach((name) => document.addEventListener(name, handler, { passive: true }));
    return () => {
      events.forEach((name) => document.removeEventListener(name, handler));
    };
  }, [start]);

  const playChime = useCallback(() => {
    if (typeof window === "undefined") return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!chimeContextRef.current) {
      chimeContextRef.current = new AudioContextClass();
    }

    const context = chimeContextRef.current;
    if (context.state === "suspended") {
      context.resume().catch(() => {});
    }

    const now = context.currentTime;
    const chimeGain = context.createGain();
    chimeGain.gain.value = 0.05;
    chimeGain.connect(context.destination);

    CHIME_FREQUENCIES.forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const noteGain = context.createGain();
      const startTime = now + index * 0.085;

      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      noteGain.gain.setValueAtTime(0.0001, startTime);
      noteGain.gain.exponentialRampToValueAtTime(0.6, startTime + 0.02);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.5);

      oscillator.connect(noteGain);
      noteGain.connect(chimeGain);
      oscillator.start(startTime);
      oscillator.stop(startTime + 1.7);
    });
  }, []);

  useEffect(() => {
    return () => {
      if (fadeFrameRef.current) window.cancelAnimationFrame(fadeFrameRef.current);
      if (stopTimerRef.current) window.clearTimeout(stopTimerRef.current);

      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.src = "";
        audio.remove();
        audioRef.current = null;
      }

      if (chimeContextRef.current && chimeContextRef.current.state !== "closed") {
        chimeContextRef.current.close().catch(() => {});
      }
      chimeContextRef.current = null;
    };
  }, []);

  return { enabled, supported, start, stop, toggle, playChime };
}
