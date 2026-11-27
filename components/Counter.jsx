"use client";

import { useEffect, useState } from "react";
import useInView from "./useInView";

// Mốc gặp nhau chỉ dùng để tính số ngày, không hiển thị trên trang.
const MEETING_DATE = new Date(2026, 6, 31);
const DAY_MS = 24 * 60 * 60 * 1000;

export default function Counter() {
  const [days, setDays] = useState(null);
  const [display, setDisplay] = useState(0);
  const [ref, inView] = useInView({ threshold: 0.35 });

  useEffect(() => {
    const today = new Date();
    const start = new Date(MEETING_DATE);
    today.setHours(0, 0, 0, 0);
    start.setHours(0, 0, 0, 0);
    setDays(Math.max(0, Math.floor((today.getTime() - start.getTime()) / DAY_MS)));
  }, []);

  useEffect(() => {
    if (!inView || days === null) return;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
      setDisplay(days);
      return;
    }

    let frame = 0;
    const startedAt = performance.now();
    const duration = 1600;

    const tick = (now) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(days * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, days]);

  return (
    <section ref={ref} className="section counter-section">
      <p className="eyebrow" data-reveal>
        03 · Từ ngày hôm đó
      </p>
      <h2 className="section-heading" data-reveal style={{ "--reveal-delay": "80ms" }}>
        Một con số nhỏ.
      </h2>
      <p className="section-sub" data-reveal style={{ "--reveal-delay": "160ms" }}>
        Nhưng là con số anh muốn giữ.
      </p>

      <div className="counter-orbit" data-reveal="scale" data-parallax="20">
        <span className="counter-heart" aria-hidden="true">
          ♥
        </span>
        <div className="counter-inner">
          <span
            className="counter-number"
            aria-label={days === null ? "Đang tính số ngày" : `${days} ngày`}
          >
            {display}
          </span>
          <span className="counter-unit">ngày</span>
        </div>
      </div>

      <p className="counter-label" data-reveal style={{ "--reveal-delay": "240ms" }}>
        Kể từ ngày đầu tiên mình gặp nhau
      </p>

      <p className="counter-note" data-reveal style={{ "--reveal-delay": "330ms" }}>
        Anh vẫn thấy mình may mắn vì ngày hôm đó đã gặp em.
        <br />
        Nếu được chọn lại, anh vẫn sẽ chọn gặp em.
      </p>
    </section>
  );
}
