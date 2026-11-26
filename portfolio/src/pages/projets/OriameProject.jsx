import ProjectLayout from '../../layouts/ProjectLayout';
import OriameIntroSection from '../../components/projects/oriame/OriameIntroSection';
import OriameResearchSection from '../../components/projects/oriame/OriameResearchSection';
import OriameOodaSection from '../../components/projects/oriame/OriameOodaSection';
import OriameArchitectureSection from '../../components/projects/oriame/OriameArchitectureSection';
import OriameConclusionSection from '../../components/projects/oriame/OriameConclusionSection';
import './OriameProject.css';


export default function OriameProject() {
  return (
    <ProjectLayout
      title="ORIAME"
      date="02–08/2026"
      role="Ingénieur Cogniticien & Product Designer"
      company="Orionis Consulting"
    >
      <OriameIntroSection />
      <OriameResearchSection />
      <OriameOodaSection />
      <OriameArchitectureSection />
      <OriameConclusionSection />
    </ProjectLayout>
  );
}