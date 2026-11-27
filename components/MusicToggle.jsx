"use client";

export default function MusicToggle({ enabled, supported, onToggle, tone = "day" }) {
  if (!supported) return null;

  return (
    <button
      type="button"
      className={`music-toggle ${tone === "night" ? "is-night" : ""} ${enabled ? "is-on" : ""}`}
      onClick={onToggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Tắt nhạc nền" : "Bật nhạc nền"}
      title={enabled ? "Tắt nhạc nền" : "Bật nhạc nền"}
    >
      {enabled ? (
        <span className="music-bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M9 18V5l10-2v13"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="6" cy="18" r="2.6" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="16" cy="16" r="2.6" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      )}
      <span>{enabled ? "Nhạc" : "Nhạc"}</span>
    </button>
  );
}
