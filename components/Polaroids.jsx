const PHOTOS = [
  {
    src: "/images/couple.jpg",
    alt: "Nam và Hương trong một buổi tối có đèn vàng",
    caption: "Mình",
    tilt: "1.6deg",
    tape: "washi",
    photo: "couple",
    featured: true,
    parallax: 18,
  },
];

export default function Polaroids() {
  return (
    <section className="section polaroid-section">
      <p className="eyebrow" data-reveal style={{ textAlign: "center" }}>
        01 · Khoảnh khắc của mình
      </p>
      <h2 className="section-heading" data-reveal style={{ "--reveal-delay": "80ms" }}>
        Một câu chuyện nhỏ.
      </h2>
      <p className="section-sub" data-reveal style={{ "--reveal-delay": "160ms" }}>
        Từ một ngày rất bình thường, đến những buổi tối không muốn về. Ảnh thì ít, nhưng anh nhớ đủ.
      </p>

      <div className="polaroid-track" aria-label="Album ảnh của Nam và Hương">
        {PHOTOS.map((photo, index) => (
          <figure
            key={photo.src}
            className={`polaroid-card ${photo.featured ? "featured" : ""}`}
            data-photo={photo.photo}
            data-reveal="photo"
            data-parallax={photo.parallax}
            style={{
              "--tilt": photo.tilt,
              "--reveal-delay": `${230 + index * 110}ms`,
            }}
          >
            <span className={photo.tape} aria-hidden="true" />
            <div className="polaroid-photo">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </div>
            <figcaption className="polaroid-caption">{photo.caption}</figcaption>
          </figure>
        ))}
      </div>

      <p className="polaroid-hint" data-reveal style={{ "--reveal-delay": "580ms" }}>
        Một tấm ảnh, thật nhiều điều để nhớ ♥
      </p>

      <div
        className="trait-row"
        aria-label="Ba điều anh thích ở em"
        data-reveal
        style={{ "--reveal-delay": "650ms" }}
      >
        <span>
          Giỏi <i>✦</i>
        </span>
        <span>
          Xinh <i>✦</i>
        </span>
        <span>Đáng yêu</span>
      </div>
    </section>
  );
}
