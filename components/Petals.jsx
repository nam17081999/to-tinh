const PETALS = [
  { left: "3%", delay: "-1s", duration: "16s", size: 11, color: "lavender", opacity: 0.62 },
  { left: "9%", delay: "-7s", duration: "21s", size: 8, color: "blush", opacity: 0.7 },
  { left: "16%", delay: "-13s", duration: "18s", size: 13, color: "rose", opacity: 0.42 },
  { left: "23%", delay: "-3s", duration: "23s", size: 7, color: "gold", opacity: 0.7 },
  { left: "30%", delay: "-11s", duration: "17s", size: 10, color: "lavender", opacity: 0.55 },
  { left: "37%", delay: "-6s", duration: "25s", size: 9, color: "blush", opacity: 0.62 },
  { left: "44%", delay: "-15s", duration: "20s", size: 12, color: "rose", opacity: 0.35 },
  { left: "51%", delay: "-2s", duration: "22s", size: 7, color: "lavender", opacity: 0.68 },
  { left: "58%", delay: "-9s", duration: "18s", size: 11, color: "gold", opacity: 0.55 },
  { left: "65%", delay: "-18s", duration: "24s", size: 8, color: "blush", opacity: 0.6 },
  { left: "72%", delay: "-5s", duration: "19s", size: 13, color: "lavender", opacity: 0.45 },
  { left: "79%", delay: "-12s", duration: "21s", size: 9, color: "rose", opacity: 0.48 },
  { left: "86%", delay: "-8s", duration: "17s", size: 7, color: "blush", opacity: 0.7 },
  { left: "93%", delay: "-16s", duration: "23s", size: 10, color: "lavender", opacity: 0.56 },
  { left: "12%", delay: "-20s", duration: "26s", size: 6, color: "gold", opacity: 0.6 },
  { left: "69%", delay: "-22s", duration: "27s", size: 6, color: "lavender", opacity: 0.5 },
  { left: "41%", delay: "-24s", duration: "28s", size: 8, color: "blush", opacity: 0.52 },
  { left: "89%", delay: "-10s", duration: "20s", size: 12, color: "rose", opacity: 0.3 },
];

export default function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {PETALS.map((petal, index) => (
        <span
          key={index}
          className={`petal petal--${petal.color}`}
          style={{
            left: petal.left,
            width: petal.size,
            height: Math.round(petal.size * 0.82),
            opacity: petal.opacity,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
          }}
        />
      ))}
    </div>
  );
}
