export default function StoryDivider({ delay = 0 }) {
  return (
    <div
      className="story-divider"
      data-reveal="line"
      style={{ "--reveal-delay": `${delay}ms` }}
      aria-hidden="true"
    >
      <span className="story-divider-line" />
      <span className="story-divider-mark">
        <span>♥</span>
      </span>
      <span className="story-divider-line" />
    </div>
  );
}
