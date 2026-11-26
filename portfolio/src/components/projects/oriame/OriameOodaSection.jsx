import { ORIAME_OODA_DATA } from '../../../data/oriameData/oriameOodaData.js';
import OodaCockpitPreview from './OodaCockpitPreview';
import './OriameOodaComponents.css'

export default function OriameOodaSection() {
  const { sectionTitle, sectionLead, steps } = ORIAME_OODA_DATA;

  return (
    <section className="oriame-ooda-section" aria-labelledby="oriame-ooda-title">
      <div className="oriame-section-header">
        <h2 id="oriame-ooda-title">{sectionTitle}</h2>
        <p>{sectionLead}</p>
      </div>

      <OodaCockpitPreview steps={steps} />
    </section>
  );
}