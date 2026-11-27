"use client";

import { useRef, useState } from "react";

const NO_LABELS = ["Từ chối", "Chắc không?", "Em thử lại đi", "Nút này nhát lắm"];
const NO_SPOTS = [
  { x: 50, y: 8 },
  { x: 4, y: 74 },
  { x: 96, y: 74 },
  { x: 50, y: 88 },
];

export default function Question({ onAccept }) {
  const [dodges, setDodges] = useState(0);
  const [noGone, setNoGone] = useState(false);
  const [noAbsolute, setNoAbsolute] = useState(false);
  const [noPos, setNoPos] = useState(NO_SPOTS[0]);
  const [accepted, setAccepted] = useState(false);
  const lastDodgeRef = useRef(0);

  const dodge = () => {
    if (noGone) return;

    const now = Date.now();
    if (now - lastDodgeRef.current < 180) return;
    lastDodgeRef.current = now;

    if (dodges >= 3) {
      setDodges(4);
      setNoGone(true);
      return;
    }

    const next = dodges + 1;
    const spot = NO_SPOTS[(next - 1) % NO_SPOTS.length];
    setNoPos({
      x: spot.x,
      y: spot.y,
    });
    setNoAbsolute(true);
    setDodges(next);
  };

  const handleYes = () => {
    if (accepted) return;
    setAccepted(true);
    onAccept?.();
  };

  const yesScale = accepted ? 1 : noGone ? 1 : 1 + dodges * 0.12;

  return (
    <section className="section question-section" id="cau-hoi">
      <p className="eyebrow" data-reveal style={{ textAlign: "center" }}>
        04 · Điều quan trọng nhất
      </p>

      <div className="question-card" data-reveal="scale" style={{ "--reveal-delay": "100ms" }}>
        <div className="question-ticket">
          <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
            <span className="question-ticket-heart" aria-hidden="true">
              ♥
            </span>
            Lời hỏi quan trọng nhất
          </span>
          <strong>Duy nhất</strong>
        </div>

        <h2 className="question-title">
          Em <em>đồng ý</em> làm bạn gái anh nhé?
        </h2>
        <p className="question-sub">Anh chuẩn bị câu này lâu rồi. Em bấm thử nhé.</p>

        <div className="question-actions">
          <button
            type="button"
            className={`btn-yes ${noGone || accepted ? "is-full" : ""}`}
            style={{ transform: `scale(${yesScale})` }}
            onClick={handleYes}
            aria-label="Em đồng ý làm bạn gái anh"
          >
            {accepted ? "Anh biết mà ♥" : "Em đồng ý ♥"}
          </button>

          {!accepted && (
            <button
              type="button"
              className={`btn-no ${noAbsolute ? "is-absolute" : ""} ${noGone ? "is-gone" : ""}`}
              style={{
                ...(noAbsolute
                  ? {
                      left: `${noPos.x}%`,
                      top: `${noPos.y}%`,
                      transform: `translate(${noPos.x === 50 ? "-50%" : noPos.x === 96 ? "-100%" : "0"}, ${noPos.y >= 70 ? "-100%" : "0"}) scale(var(--no-scale, 1))`,
                    }
                  : {}),
                "--no-scale": Math.max(0.72, 1 - dodges * 0.06),
              }}
              onPointerDown={(event) => {
                event.preventDefault();
                dodge();
              }}
              onTouchStart={(event) => {
                event.preventDefault();
                dodge();
              }}
              onClick={(event) => {
                event.preventDefault();
                dodge();
              }}
              aria-label="Nút Từ chối, sẽ né khi bấm"
            >
              {NO_LABELS[Math.min(dodges, NO_LABELS.length - 1)]}
            </button>
          )}
        </div>

        {accepted ? (
          <p className="no-gone-note">Vậy là em đồng ý rồi nhé. Anh vui lắm.</p>
        ) : noGone ? (
          <p className="no-gone-note">Nút Từ chối đã trốn mất rồi. Chỉ còn một lựa chọn thôi em.</p>
        ) : (
          <p className="question-footnote">Nút Từ chối hơi nhát. Em thông cảm nhé.</p>
        )}
      </div>
    </section>
  );
}
