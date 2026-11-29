import ProjectLayout from '../../layouts/ProjectLayout';
import OnboardingIntroSection from '../../components/projects/onboarding/intro/OnboardingIntroSection';
import OnboardingPipelineSection from '../../components/projects/onboarding/pipeline/OnboardingPipelineSection';
import OnboardingArchitectureSection from '../../components/projects/onboarding/architecture/OnboardingArchitectureSection';
import OnboardingConclusionSection from '../../components/projects/onboarding/conclusion/OnboardingConclusionSection';


export default function OnboardingProject() {
  return (
    <ProjectLayout
      title="Onboarding App"
      date="07/2026 → 11/2026"
      role="Ingénieur IA & développeur"
      company="Oriame × Ezytail"
    >
      <OnboardingIntroSection />
      <OnboardingPipelineSection />
      <OnboardingArchitectureSection />
      <OnboardingConclusionSection />
    </ProjectLayout>
  );
}
