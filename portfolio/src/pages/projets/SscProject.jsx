import ProjectLayout from '../../layouts/ProjectLayout';
import SscIntroSection from '../../components/projects/ssc/intro/SscIntroSection';
import SscRoadmapSection from '../../components/projects/ssc/roadmap/SscRoadmapSection';
import SscProtocolSection from '../../components/projects/ssc/protocol/SscProtocolSection';
import SscPipelineSection from '../../components/projects/ssc/pipeline/SscPipelineSection';
import SscDataRejectionSection from '../../components/projects/ssc/pipeline/SscDataRejectionSection';
import SscResultsSection from '../../components/projects/ssc/results/SscResultsSection';
import './SscProject.css';


export default function SscProject() {
  return (
    <ProjectLayout
      title="Analyse SSC"
      date="09/2025–02/2026"
      role="UX researcher, data analyst"
      company="ENSC x SII Nouvelle-Aquitaine"
    >
        <SscIntroSection />
        <SscRoadmapSection />
        <SscProtocolSection />
        <SscPipelineSection />
        <SscDataRejectionSection />
        <SscResultsSection />
    </ProjectLayout>
  );
}
