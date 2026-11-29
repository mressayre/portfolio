import RichText from "../RichText";

export default function ArchitectureItem({ item }) {
  return (
    <li className="onb-archi-item">
      <strong className="onb-archi-item-title">{item.title}</strong>
      <p className="onb-archi-item-text">
        <RichText text={item.text} />
      </p>
    </li>
  );
}
