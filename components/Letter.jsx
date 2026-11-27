"use client";

import { ArrowDown, Flower } from "./Art";
import useInView from "./useInView";

const PARAGRAPHS = [
  "Lúc đầu anh không định yêu ai. Anh chỉ nghĩ mình sẽ là anh em chơi với nhau thui.",
  "Nhưng chuyện gì đến cũng đến, anh từ quý em và dần dần có tình cảm với em lúc nào không hay.",
  "Anh đã để em đợi. Anh không có lý do gì hay ho để biện minh cho sự chậm trễ đó. Anh chỉ biết mình đã để em đợi lâu hơn em xứng đáng. Anh xin lỗi.",
  "Hôm nay anh không muốn nói vòng vo nữa. Anh yêu em. Anh muốn là người nắm tay em, không chỉ trong những ngày vui, mà trên mọi đoạn đường.",
];

export default function Letter() {
  const [ref, inView] = useInView({ threshold: 0.2 });

  return (
    <section className="section letter-section">
      <p className="eyebrow" data-reveal style={{ textAlign: "center" }}>
        02 · Lá thư
      </p>
      <h2 className="section-heading" data-reveal style={{ "--reveal-delay": "80ms" }}>
        Viết hơi vụng, nhưng thật.
      </h2>
      <p className="section-sub" data-reveal style={{ "--reveal-delay": "160ms" }}>
        Có mấy điều anh giữ lâu rồi, hôm nay mới dám viết ra.
      </p>

      <article ref={ref} className={`letter-paper ${inView ? "is-visible" : ""}`}>
        <Flower className="letter-flower" />

        <p className="letter-greeting letter-line" style={{ transitionDelay: "0.1s" }}>
          Gửi Hương,
        </p>

        <div className="letter-body">
          {PARAGRAPHS.map((paragraph, index) => (
            <p
              key={index}
              className="letter-line"
              style={{ transitionDelay: `${0.22 + index * 0.16}s` }}
            >
              {paragraph}
            </p>
          ))}
        </div>

        <p
          className="letter-question letter-line"
          style={{ transitionDelay: "0.94s" }}
        >
          Anh có một điều muốn hỏi em...
        </p>
        <ArrowDown className="letter-arrow" />

        <p className="letter-signature letter-line" style={{ transitionDelay: "1.08s" }}>
          Anh, Nam ♥
        </p>

        <p className="letter-ps letter-line" style={{ transitionDelay: "1.2s" }}>
          P.S. Cảm ơn em vì đã đến.
        </p>

        <span className="letter-seal" aria-hidden="true">
          <span className="letter-seal-monogram">N ♥ H</span>
        </span>
      </article>
    </section>
  );
}
