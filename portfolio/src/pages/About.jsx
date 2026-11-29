import HeroSectionAbout from '../sections/about/HeroSectionAbout'
import CtaSection from '../sections/about/CtaSection'
import ParcoursSection from '../sections/about/ParcoursSection'
import NonProSection from '../sections/about/NonProSection';

import './Pages.css';

export default function About() {
    return (
        <div className="container">
            <HeroSectionAbout />
            <ParcoursSection />
            <NonProSection />
            <CtaSection />
        </div>
    );
}