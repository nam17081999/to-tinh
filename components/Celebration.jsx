"use client";

import { useEffect } from "react";
import useInView from "./useInView";

export default function Celebration({ onShowRing, autoScroll = true }) {
  const [ref, inView] = useInView({ threshold: 0.2 });

  useEffect(() => {
    if (!autoScroll) return;

    const timer = window.setTimeout(() => {
      document.getElementById("ket-qua")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 350);

    return () => window.clearTimeout(timer);
  }, [autoScroll]);

  return (
    <section className="section celebration-section" id="ket-qua">
      <p className="eyebrow" data-reveal style={{ textAlign: "center" }}>
        05 · Chuyện chính thức
      </p>

      <article ref={ref} className={`certificate reveal ${inView ? "is-visible" : ""}`}>
        <p className="certificate-kicker">Chuyện của chúng mình</p>
        <h2>
          Nam <span>&amp;</span> Hương
        </h2>

        <p className="certificate-date">29.11.2026</p>

        <div className="certificate-rows">
          <div className="certificate-row">
            <span>Người chứng kiến</span>
            <span>Trái tim</span>
          </div>
          <div className="certificate-row">
            <span>Hiệu lực</span>
            <span>Từ hôm nay, mãi về sau</span>
          </div>
          <div className="certificate-row is-highlight">
            <span>Kết quả</span>
            <span>Hương chính thức là người yêu của Nam</span>
          </div>
        </div>

        <div className="certificate-stamp">
          Đã ký
          <span>Nam & Hương</span>
        </div>
      </article>

      <div className="celebration-next">
        <button type="button" className="btn-ghost" onClick={onShowRing}>
          Còn một điều nữa... <span>↓</span>
        </button>
        <span className="celebration-caption">Anh để dành điều cuối cùng cho em.</span>
      </div>
    </section>
  );
}
