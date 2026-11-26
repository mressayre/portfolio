import MediatorItem from "./MediatorItem";

export default function MediatorColumn({ column }) {
  return (
    <article className={`mus-panel mus-mediator-column mus-mediator-column--${column.variant}`}>
      <h3 className="mus-mediator-title">
        <span className="mus-mediator-icon" aria-hidden="true">
          {column.variant === "redline" ? "✕" : "!"}
        </span>
        {column.title}
      </h3>
      <ul className="mus-mediator-list">
        {column.items.map((item) => (
          <MediatorItem key={item.id} item={item} />
        ))}
      </ul>
    </article>
  );
}
