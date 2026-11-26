export default function MeasureItem({ measure, toolLabel }) {
  return (
    <li className={`mus-measure mus-measure--${measure.tool}`}>
      <span className="mus-measure-tool">{toolLabel}</span>
      <p className="mus-measure-content">{measure.content}</p>
    </li>
  );
}
