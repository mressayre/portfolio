import { ORIAME_RESEARCH_DATA } from '../../../data/oriameData/oriameResearchData';
import KeyFindingsRow from './KeyFindingsRow';
import PersonasExplorer from './PersonasExplorer';
import './OriameResearchComponents.css'

export default function OriameResearchSection() {
  const { sectionTitle, sectionSubtitle, keyFindings, personas } = ORIAME_RESEARCH_DATA;

  return (
    <section className="oriame-research-section" aria-labelledby="oriame-research-title">
      <div className="oriame-section-header">
        <h2 id="oriame-research-title">{sectionTitle}</h2>
        <p>{sectionSubtitle}</p>
      </div>

      <KeyFindingsRow findings={keyFindings} />

      <PersonasExplorer
        personas={personas}
        defaultId={personas[0]?.id}
      />
    </section>
  );
}