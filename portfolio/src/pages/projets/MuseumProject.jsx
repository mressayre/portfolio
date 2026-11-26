import ProjectLayout from '../../layouts/ProjectLayout';
import MuseumIntroSection from '../../components/projects/museum/intro/MuseumIntroSection';
import MuseumRoadmapSection from '../../components/projects/museum/roadmap/MuseumRoadmapSection';
import MuseumMethodSection from '../../components/projects/museum/method/MuseumMethodSection';
import MuseumResultsSection from '../../components/projects/museum/results/MuseumResultsSection';
import MuseumMediatorsSection from '../../components/projects/museum/mediators/MuseumMediatorsSection';
import MuseumRecommendationsSection from '../../components/projects/museum/recommendations/MuseumRecommendationsSection';
import MuseumConclusionSection from '../../components/projects/museum/conclusion/MuseumConclusionSection';


export default function MuseumProject() {
  return (
    <ProjectLayout
      title="IA & Culture"
      date="05/2026"
      role="UX researcher"
      company="Étude d'opportunités · Cité des Sciences"
    >
      <MuseumIntroSection />
      <MuseumRoadmapSection />
      <MuseumMethodSection />
      <MuseumResultsSection />
      <MuseumMediatorsSection />
      <MuseumRecommendationsSection />
      <MuseumConclusionSection />
    </ProjectLayout>
  );
}
