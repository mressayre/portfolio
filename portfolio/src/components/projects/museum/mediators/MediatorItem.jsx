export default function MediatorItem({ item }) {
  return (
    <li className="mus-mediator-item">
      <h4 className="mus-mediator-item-title">{item.title}</h4>
      <p className="mus-mediator-item-text">{item.text}</p>
    </li>
  );
}
