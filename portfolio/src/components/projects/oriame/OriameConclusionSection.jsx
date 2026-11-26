import { useState } from 'react';
import { ORIAME_CONCLUSION_DATA } from '../../../data/oriameData/oriameConclusionData';
import './OriameConclusionComponents.css'

function findAudienceById(audiences, audienceId) {
  return audiences.find((item) => item.id === audienceId) || audiences[0];
}

export default function OriameConclusionSection() {
  const {
    sectionTitle,
    sectionLead,
    deliverablesBlock,
    personalReflectionBlock,
    feedbackBlock
  } = ORIAME_CONCLUSION_DATA;

  const [activeAudienceId, setActiveAudienceId] = useState(
    feedbackBlock.audiences[0]?.id || ''
  );

  const activeAudience = findAudienceById(
    feedbackBlock.audiences,
    activeAudienceId
  );

  return (
    <section
      className="oriame-conclusion-section"
      aria-labelledby="oriame-conclusion-title"
    >
      <div className="oriame-section-header">
        <h2 id="oriame-conclusion-title">{sectionTitle}</h2>
        <p>{sectionLead}</p>
      </div>

      <div className="oriame-conclusion-grid">
        <article className="oriame-conclusion-card">
          <h3>{deliverablesBlock.title}</h3>
          {deliverablesBlock.paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
          <ul className="oriame-conclusion-tags">
            {deliverablesBlock.highlights.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </article>

        <article className="oriame-conclusion-card">
          <h3>{personalReflectionBlock.title}</h3>
          {personalReflectionBlock.paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </article>
      </div>

      <div className="oriame-feedback-box">
        <div className="oriame-feedback-header">
          <div>
            <h3>{feedbackBlock.title}</h3>
            <p className="oriame-feedback-disclaimer">
              {feedbackBlock.disclaimer}
            </p>
          </div>

          <div
            className="oriame-feedback-pills"
            role="group"
            aria-label="Filtrer les retours d'équipe"
          >
            {feedbackBlock.audiences.map((item) => {
              const isSelected = item.id === activeAudience.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`oriame-feedback-pill ${isSelected ? 'is-selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => setActiveAudienceId(item.id)}
                >
                  {item.roleLabel}
                </button>
              );
            })}
          </div>
        </div>

        <blockquote className="oriame-feedback-quote" aria-live="polite">
          <span className="oriame-feedback-role">{activeAudience.roleLabel}</span>
          <p>{activeAudience.summary}</p>
        </blockquote>
      </div>
    </section>
  );
}