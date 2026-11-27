import Image from "next/image";
import { Shuttlecock } from "./Art";

export default function Hero() {
  return (
    <section className="section hero">
      <div className="hero-art-wrap" data-parallax="26">
        <div className="hero-art" data-reveal="scale">
          <Image
            src="/images/love-hero-20261128.png"
            alt="Khoảnh khắc đáng nhớ của Nam và Hương"
            fill
            priority
            sizes="(max-width: 480px) 86vw, 400px"
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
          <span className="hero-date">29 · 11 · 2026</span>
        </div>
        <span className="hero-spark hero-spark-1" aria-hidden="true">
          ✦
        </span>
        <span className="hero-spark hero-spark-2" aria-hidden="true">
          ✦
        </span>
        <span className="hero-spark hero-spark-3" aria-hidden="true">
          ✦
        </span>
      </div>

      <p className="eyebrow" data-reveal style={{ "--reveal-delay": "140ms" }}>
        Một điều nhỏ anh muốn nói
      </p>
      <h1 className="hero-title" data-reveal style={{ "--reveal-delay": "220ms" }}>
        Chuyện mình bắt đầu từ <em>một lần gặp</em>.
      </h1>
      <p className="hero-text" data-reveal style={{ "--reveal-delay": "330ms" }}>
        Anh không giỏi nói mấy lời này, nên anh làm một trang nhỏ. Em đọc chậm thôi nhé.
      </p>

      <div
        className="divider"
        data-reveal
        style={{ marginTop: 28, "--reveal-delay": "430ms" }}
      >
        <Shuttlecock size={20} />
      </div>

      <div className="scroll-hint">
        <span />
        Kéo xuống nhé
      </div>
    </section>
  );
}
