export default function IntroHero({ title, subtitle }) {
  return (
    <div className="mus-hero-copy">
      <h1 className="mus-hero-title">{title}</h1>
      <p className="mus-hero-subtitle">{subtitle}</p>
    </div>
  );
}
