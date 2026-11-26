import { ORIAME_INTRO_CONTENT } from '../../../data/oriameData/oriameIntroData';
import PerspectiveSwitch from './PerspectiveSwitch';
import ProjectTimeline from './ProjectTimeline';
import './OriameIntroComponents.css'

export default function OriameIntroSection() {
  const { problemStatement, hookTitle, summaryParagraphs, perspectives, timelineTitle, timelineSteps } = ORIAME_INTRO_CONTENT;

  return (
    <section className="oriame-intro-section" aria-labelledby="oriame-hook-title">
        <div className='intro-title'>
            <h1 id="oriame-hook-title">{hookTitle}</h1>
            <p className="oriame-problem-tag">{problemStatement}</p>
        </div>
        
        
        <div className='intro-content'>
            <div className="oriame-summary-blocks">
                {summaryParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
                ))}
            </div>
            <PerspectiveSwitch
                perspectives={perspectives}
                defaultId={perspectives[0]?.id}
            />
        </div>

        <ProjectTimeline
            title={timelineTitle}
            steps={timelineSteps}
        />
        
    </section>
  );
}