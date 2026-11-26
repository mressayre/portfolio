import ProjectLayout from '../../layouts/ProjectLayout';
import TriominosIntroSection from '../../components/projects/triominos/intro/TriominosIntroSection';
import TriominosRoadmapSection from '../../components/projects/triominos/roadmap/TriominosRoadmapSection';
import TriominosIssuesSection from '../../components/projects/triominos/issues/TriominosIssuesSection';
import TriominosMethodSection from '../../components/projects/triominos/method/TriominosMethodSection';
import TriominosResultsSection from '../../components/projects/triominos/results/TriominosResultsSection';
import TriominosConclusionSection from '../../components/projects/triominos/conclusion/TriominosConclusionSection';


export default function TriominosProject() {
  return (
    <ProjectLayout
      title="Jeux pour tous"
      date="2025–2026"
      role="UX researcher, conception inclusive (en binôme)"
      company="Bordeaux INP - ENSC · Augmentation & Autonomie"
    >
      <TriominosIntroSection />
      <TriominosRoadmapSection />
      <TriominosIssuesSection />
      <TriominosMethodSection />
      <TriominosResultsSection />
      <TriominosConclusionSection />
    </ProjectLayout>
  );
}
