"use client";

import { useEffect, useRef, useState } from "react";

export default function Envelope({ onStarted, onOpened }) {
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);
  const timerRef = useRef(null);

  const open = () => {
    if (opening) return;
    setOpening(true);
    onStarted?.();
    timerRef.current = window.setTimeout(() => {
      setGone(true);
      onOpened?.();
    }, 1320);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      className={`envelope-cover ${opening ? "is-opening" : ""}`}
      role="button"
      tabIndex={0}
      aria-label="Mở lá thư gửi Hương"
      onClick={open}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      }}
    >
      <div className="envelope-scene">
        <div className="envelope-wrap">
          <div className="envelope-postmark">
            Gửi Hương
            <span>29 · 11 · 2026</span>
          </div>
          <div className="envelope-back" />
          <div className="envelope-front">
            <div className="envelope-address">
              <span className="envelope-to">Gửi Hương,</span>
              <span className="envelope-note">từ một người vẫn luôn để ý em.</span>
            </div>
          </div>
          <div className="envelope-flap">
            <div className="wax-seal">
              N<span>♥</span>H
            </div>
          </div>
          <div className="envelope-stamp">
            <span className="envelope-stamp-heart">♥</span>
          </div>
        </div>

        <div className="envelope-cta">
          <span className="envelope-cta-line" />
          <span>
            Chạm để mở <span className="heartbeat">♥</span>
          </span>
          <span className="envelope-cta-line" />
        </div>
        <p className="envelope-hint">Dành riêng cho em</p>
      </div>
    </div>
  );
}
