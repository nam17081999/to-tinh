"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const LOVE_START = new Date(2026, 10, 29);
const DAY_MS = 24 * 60 * 60 * 1000;

const NOTES = [
  "Mỗi ngày có em, anh vẫn thấy mình may mắn.",
  "Hôm nay anh thương em nhiều hơn hôm qua một chút.",
  "Cảm ơn em vì đã bước vào và ở lại.",
  "Chẳng cần ngày đặc biệt, có em là ngày đẹp.",
  "Anh vẫn thích em, theo cách rất bình thường và rất lâu dài.",
  "Một ngày nữa được gọi em là người yêu của anh.",
  "Mình cứ đi chậm thôi, miễn là đi cùng nhau.",
  "Có những ngày chẳng làm gì cả, chỉ cần em ở đó là đủ.",
];

const STARS = [
  { top: "8%", left: "12%", size: 2, delay: "0s", duration: "4.8s" },
  { top: "13%", left: "72%", size: 3, delay: "1.1s", duration: "5.6s" },
  { top: "20%", left: "88%", size: 2, delay: "0.4s", duration: "4.2s" },
  { top: "26%", left: "22%", size: 2, delay: "2.2s", duration: "6.2s" },
  { top: "34%", left: "7%", size: 3, delay: "1.7s", duration: "5.1s" },
  { top: "41%", left: "81%", size: 2, delay: "0.8s", duration: "4.6s" },
  { top: "49%", left: "15%", size: 2, delay: "2.8s", duration: "5.8s" },
  { top: "57%", left: "92%", size: 3, delay: "1.4s", duration: "4.4s" },
  { top: "64%", left: "6%", size: 2, delay: "0.2s", duration: "6.5s" },
  { top: "72%", left: "78%", size: 2, delay: "2.5s", duration: "5.3s" },
  { top: "81%", left: "18%", size: 3, delay: "1.2s", duration: "4.9s" },
  { top: "88%", left: "68%", size: 2, delay: "0.6s", duration: "6.1s" },
  { top: "17%", left: "44%", size: 2, delay: "3.1s", duration: "5.5s" },
  { top: "38%", left: "56%", size: 2, delay: "2s", duration: "6.8s" },
  { top: "76%", left: "46%", size: 2, delay: "0.9s", duration: "4.3s" },
];

const HEART_OFFSETS = [
  { x: -46, y: -54, rotate: -18, delay: 0 },
  { x: 0, y: -76, rotate: 8, delay: 40 },
  { x: 44, y: -58, rotate: 22, delay: 10 },
  { x: -60, y: -10, rotate: -30, delay: 70 },
  { x: 58, y: -6, rotate: 16, delay: 30 },
  { x: -28, y: 38, rotate: -12, delay: 90 },
  { x: 30, y: 42, rotate: 28, delay: 55 },
  { x: -82, y: -42, rotate: -15, delay: 20 },
  { x: 82, y: -40, rotate: 18, delay: 65 },
  { x: -82, y: 36, rotate: -24, delay: 45 },
  { x: 84, y: 34, rotate: 22, delay: 5 },
  { x: 0, y: -104, rotate: 0, delay: 80 },
];

function startOfDay(date) {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  return next;
}

function getLoveDay(date) {
  const elapsed = Math.floor((startOfDay(date) - startOfDay(LOVE_START)) / DAY_MS);
  return Math.max(1, elapsed + 1);
}

export default function LovePage({ onReplay, onHeart }) {
  const [now, setNow] = useState(() => new Date());
  const [displayDay, setDisplayDay] = useState(0);
  const [bursts, setBursts] = useState([]);
  const burstTimers = useRef([]);
  const previousDay = useRef(null);

  const dayNumber = getLoveDay(now);
  const note = useMemo(() => NOTES[(dayNumber - 1) % NOTES.length], [dayNumber]);
  const formattedDay = String(displayDay).padStart(2, "0");

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduceMotion) {
      setDisplayDay(dayNumber);
      previousDay.current = dayNumber;
      return;
    }

    const from = previousDay.current ?? 0;
    if (from === dayNumber) {
      setDisplayDay(dayNumber);
      return;
    }

    let frame = 0;
    const startedAt = performance.now();
    const duration = 1300;

    const tick = (time) => {
      const progress = Math.min(1, (time - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayDay(Math.round(from + (dayNumber - from) * eased));
      if (progress < 1) frame = window.requestAnimationFrame(tick);
      else previousDay.current = dayNumber;
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [dayNumber]);

  useEffect(() => {
    return () => {
      burstTimers.current.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const releaseHeart = () => {
    const id = `${Date.now()}-${Math.random()}`;
    setBursts((current) => [...current.slice(-2), id]);
    onHeart?.();

    const timer = window.setTimeout(() => {
      setBursts((current) => current.filter((item) => item !== id));
    }, 1600);
    burstTimers.current.push(timer);
  };

  return (
    <main className="love-page" aria-label="Trang đếm ngày yêu">
      <div className="love-sky" aria-hidden="true">
        <span className="love-moon" />
        <span className="love-halo love-halo-1" />
        <span className="love-halo love-halo-2" />
        <span className="love-shooting-star" />
        {STARS.map((star, index) => (
          <span
            key={index}
            className="love-star"
            style={{
              top: star.top,
              left: star.left,
              "--star-size": `${star.size}px`,
              "--star-delay": star.delay,
              "--star-duration": star.duration,
            }}
          />
        ))}
      </div>

      <div className="love-inner">
        <header className="love-header">
          <span className="love-monogram">
            N <i>♥</i> H
          </span>
          <span className="love-date">TỪ 29 · 11 · 2026</span>
        </header>

        <div className="love-main">
          <p className="love-kicker">Chúng mình đã yêu nhau</p>

          <div className="love-day-orbit">
            <span className="love-day-ring" aria-hidden="true" />
            <span
              className="love-day-number"
              data-digits={formattedDay.length}
              aria-label={`${dayNumber} ngày yêu nhau`}
            >
              {formattedDay}
            </span>
            <span className="love-day-unit">ngày</span>
          </div>

          <p className="love-caption">Ngày thứ {dayNumber} của chúng mình.</p>

          <div className="love-couple-profiles" aria-label="Nam và Hương">
            <figure className="love-profile">
              <div className="love-profile-photo"><img src="/images/nam.jpg" alt="Nam" /></div>
              <figcaption><strong>Nam</strong><span>17.08.1999</span></figcaption>
            </figure>
            <span className="love-profile-heart" aria-hidden="true">♥</span>
            <figure className="love-profile">
              <div className="love-profile-photo"><img src="/images/huong.jpg" alt="Hương" /></div>
              <figcaption><strong>Hương</strong><span>01.06.2005</span></figcaption>
            </figure>
          </div>

          <div className="love-note-card">
            <span className="love-note-mark" aria-hidden="true">
              “
            </span>
            <p>{note}</p>
            <span className="love-note-sign">— Nam</span>
          </div>

          <div className="love-heart-zone">
            <div className="love-heart-control">
              <button
                type="button"
                className="love-heart-button"
                onClick={releaseHeart}
                aria-label="Thả một trái tim"
              >
                <span>♥</span>
              </button>

              {bursts.map((burst) => (
                <span className="love-burst" key={burst} aria-hidden="true">
                  {HEART_OFFSETS.map((heart, index) => (
                    <i
                      key={index}
                      style={{
                        "--heart-x": `${heart.x}px`,
                        "--heart-y": `${heart.y}px`,
                        "--heart-rotate": `${heart.rotate}deg`,
                        "--heart-delay": `${heart.delay}ms`,
                      }}
                    >
                      ♥
                    </i>
                  ))}
                </span>
              ))}
            </div>
            <span className="love-tap-hint">chạm để thả tim</span>
          </div>

          <button type="button" className="love-replay" onClick={onReplay}>
            <span aria-hidden="true">↺</span>
            Xem lại chuyện của mình
          </button>
        </div>

        <footer className="love-footer">
          <span>N ♥ H</span>
          <span>made with love, for Hương</span>
        </footer>
      </div>
    </main>
  );
}
