export default function ProblemCallout({ problem }) {
  return (
    <aside className="mus-panel mus-problem" aria-label={problem.label}>
      <span className="mus-eyebrow">{problem.label}</span>
      <blockquote className="mus-quote mus-problem-text">
        <p>« {problem.text} »</p>
      </blockquote>
      <p className="mus-problem-approach">{problem.approach}</p>
    </aside>
  );
}
