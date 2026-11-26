import { ORIAME_ARCHITECTURE_DATA } from '../../../data/oriameData/oriameArchitectureData';
import ArchitectureDiagram from './ArchitectureDiagram';
import ArchitectureMindmap from './ArchitectureMindmap';
import './OriameArchitectureComponents.css';


export default function OriameArchitectureSection() {
  const {
    sectionTitle,
    transitionText,
    accessibilityNote,
    nodes,
    mindmapBranches
  } = ORIAME_ARCHITECTURE_DATA;

  return (
    <section className="oriame-arch-section" aria-labelledby="oriame-arch-title">
      <div className="oriame-section-header">
        <h2 id="oriame-arch-title">{sectionTitle}</h2>
        <p>{transitionText}</p>
      </div>

      <ArchitectureDiagram nodes={nodes} />

      <p className="oriame-arch-a11y-note">{accessibilityNote}</p>

      <ArchitectureMindmap branches={mindmapBranches} />
    </section>
  );
}