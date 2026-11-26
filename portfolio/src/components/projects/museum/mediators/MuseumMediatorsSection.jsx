import { MEDIATOR_COLUMNS, MEDIATOR_QUOTE } from "../../../../data/museumData/museumMediatorsData";
import MediatorColumn from "./MediatorColumn";
import "../MuseumShared.css";
import "./MuseumMediators.css";

export default function MuseumMediatorsSection() {
  return (
    <section id="mus-mediateurs" className="mus-section" aria-labelledby="mus-mediateurs-title">
      <header className="mus-section-header">
        <h2 id="mus-mediateurs-title" className="mus-heading">
          Voix du terrain : la réalité des médiateurs
        </h2>
        <p className="mus-lead">
          Les entretiens avec des médiateurs culturels et scientifiques révèlent un métier
          d'hyper-adaptation, et des exigences claires face à l'arrivée de l'IA.
        </p>
      </header>

      <div className="mus-mediator-grid">
        {MEDIATOR_COLUMNS.map((column) => (
          <MediatorColumn key={column.id} column={column} />
        ))}
      </div>

      <blockquote className="mus-quote">
        <p className="mus-mediator-quote">« {MEDIATOR_QUOTE} »</p>
      </blockquote>
    </section>
  );
}
