"use client";

import { useEffect, useRef, useState } from "react";
import { RingSVG } from "./Art";
import useInView from "./useInView";

export default function RingReveal({ onBeginLove }) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [ref, inView] = useInView({ threshold: 0.28 });
  const beginTimer = useRef(null);

  useEffect(() => {
    if (!inView) return;

    const timer = window.setTimeout(() => setOpen(true), 380);
    return () => window.clearTimeout(timer);
  }, [inView]);

  useEffect(() => {
    return () => {
      if (beginTimer.current) window.clearTimeout(beginTimer.current);
    };
  }, []);

  const handleReady = () => {
    if (ready) return;
    setReady(true);
    beginTimer.current = window.setTimeout(() => onBeginLove?.(), 1150);
  };

  return (
    <section ref={ref} className="section ring-section" id="ring">
      <p className="eyebrow" data-reveal>
        06 · Điều cuối cùng
      </p>

      <div
        className="ring-stage"
        data-reveal="scale"
        data-parallax="18"
        style={{ "--reveal-delay": "80ms" }}
      >
        <div className={`ring-box ${open ? "is-open" : ""}`} aria-hidden="true">
          <span className="ring-glow" />
          <div className="ring-box-base" />
          <div className="ring-box-inner" />
          <div className="ring-box-lid" />

          <div className="ring-jewel">
            <RingSVG />
          </div>

          <span className="sparkle sparkle-1">✦</span>
          <span className="sparkle sparkle-2">✦</span>
          <span className="sparkle sparkle-3">✦</span>
        </div>
      </div>

      <h2 className="ring-title" data-reveal style={{ "--reveal-delay": "160ms" }}>
        Anh có một chiếc nhẫn nhỏ.
      </h2>
      <p className="ring-text" data-reveal style={{ "--reveal-delay": "250ms" }}>
        Nó không phải để giữ em lại. Mà để em biết, anh muốn đi cùng em lâu thật lâu.
      </p>
      <p className="ring-hand" data-reveal style={{ "--reveal-delay": "330ms" }}>
        Đưa tay đây, anh đeo cho em nhé.
      </p>

      {ready ? (
        <p className="ring-final" aria-live="polite">
          Vậy thì... nhìn anh một chút nhé. <span>♥</span>
        </p>
      ) : (
        <button type="button" className="btn-ghost" onClick={handleReady}>
          Em sẵn sàng <span>♥</span>
        </button>
      )}

      <p className="celebration-caption" style={{ marginTop: 18 }}>
        Chiếc nhẫn thật đang chờ em ngoài đời.
      </p>
    </section>
  );
}
