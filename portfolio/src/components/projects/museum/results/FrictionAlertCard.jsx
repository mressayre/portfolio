export default function FrictionAlertCard({ alert }) {
  return (
    <article className="mus-alert-card">
      <span className="mus-alert-value">{alert.value}</span>
      <h4 className="mus-alert-title">{alert.title}</h4>
      <p className="mus-alert-text">{alert.text}</p>
    </article>
  );
}
