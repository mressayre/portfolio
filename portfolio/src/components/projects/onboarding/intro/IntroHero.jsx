export default function IntroHero({ title, subtitle }) {
  return (
    <div className="onb-hero-copy">
      <h1 className="onb-hero-title">{title}</h1>
      <p className="onb-hero-subtitle">{subtitle}</p>
    </div>
  );
}
