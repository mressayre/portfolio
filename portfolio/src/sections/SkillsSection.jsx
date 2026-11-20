import './SkillsSection.css';
import TechMarquee from '../components/TechMarquee';

// Importe tes logos (mets tes icônes SVG/PNG dans ton dossier assets)
import reactLogo from '../assets/react.svg';
import pythonLogo from '../assets/python.svg';
import nodeLogo from '../assets/node.svg';
import figmaLogo from '../assets/figma.svg';
import githubLogo from '../assets/Vector.svg';
import dockerLogo from '../assets/docker.svg';
import postmanLogo from '../assets/postman.svg'
import copilotLogo from '../assets/microsoft-copilot.svg'
import makeLogo from '../assets/make.svg'
import ollamaLogo from '../assets/ollama.svg'
import langLogo from '../assets/langchain-wordmark.svg'
import n8nLogo from '../assets/n8n.svg'
import htmlLogo from '../assets/html.svg'
import cssLogo from '../assets/css.svg'
import sqlLogo from '../assets/sql.svg'
import azureLogo from '../assets/microsoft-azure.svg'
import canvaLogo from '../assets/canva.svg'




export default function SkillsSection() {
    // Liste 1 : Langages & Frameworks
    const languagesAndFrameworks = [
        { name: 'React', icon: reactLogo },
        { name: 'Python', icon: pythonLogo },
        { name: 'Node.js', icon: nodeLogo },
        { name: 'FastAPI', icon: pythonLogo },
        { name: 'C#', icon: pythonLogo },
        { name: 'HTML', icon: htmlLogo },
        { name: 'CSS', icon: cssLogo },
        { name: 'SQL', icon: sqlLogo },
        { name: 'SPARQL', icon: reactLogo },
        { name: 'Pydantic', icon: pythonLogo },
    ];

    // Liste 2 : Outils, Cloud & IA
    const toolsAndCloud = [
        { name: 'GitHub', icon: githubLogo },
        { name: 'Figma', icon: figmaLogo },
        { name: 'Docker', icon: dockerLogo },
        { name: 'n8n', icon: n8nLogo },
        { name: 'Make', icon: makeLogo },
        { name: 'Copilot Studio', icon: copilotLogo },
        { name: 'Postman', icon: postmanLogo },
        { name: 'Azure SQL / Key Vault', icon: azureLogo },
        { name: 'LangChain / LangGraph', icon: langLogo },
        { name: 'Ollama', icon: ollamaLogo },
        { name: 'MarkItDown', icon: pythonLogo },
        { name: 'Canvas', icon: canvaLogo}
    ];

    return (
        <section className='skills-section'>
            <h2>Skills & tools</h2>
            <div className='skills-part'>
                <section className='dev-skills'>
                    <h3>Ingénierie logicielle, Web & IA appliquée</h3>
                    <ul className='detail-skills-list'>
                        <li className='detailed-skill'>
                            <p className='title-detail-skill'>Développement & Architecture : </p>
                            <p>développement web full-stack, conception d'API, modélisation de bases de données relationnelles, conteneurisation et déploiement cloud.</p>
                        </li>
                        <li className='detailed-skill'>
                            <p className='title-detail-skill'>IA & Automatisation : </p>
                            <p>conception d'agents IA, architectures de recherche augmentée par récupération, orchestration et automatisation de workflows.</p>
                        </li>
                        <li className='detailed-skill'>
                            <p className='title-detail-skill'>Data science & Statistiques : </p>
                            <p>préparation et nettoyage de données, statistiques inférentielles, tests d'hypothèses, réduction de dimension et visualisation de données d'aide à la décision.</p>
                        </li>
                        <li className='detailed-skill'>
                            <p className='title-detail-skill'>Ingénierie des connaissances : </p>
                            <p>modélisation ontologique, taxonomies métiers, bases de données graphes, capitalisation des connaissances d'experts et jumeaux numériques cognitifs.</p>
                        </li>
                    </ul>
                </section>
                <section className='fh-skills'>
                    <h3>Human Factors & cognitive ergonomy</h3>
                    <ul className='detail-skills-list'>
                        <li className='detailed-skill'>
                            <p className='title-detail-skill'>Modélisation cognitive :</p>
                            <p>modélisation de l'activité, évaluation de la charge mentale et conscience de la situation (dont boucle décisionnelle)</p>
                        </li>
                        <li className='detailed-skill'>
                            <p className='title-detail-skill'>Mesures expérimentales :</p>
                            <p>conception de protocoles expérimentaux, oculométrie, variabilité cardiaque et analyse du stress en contexte contraint.</p>
                        </li>
                        <li className='detailed-skill'>
                            <p className='title-detail-skill'>Systèmes Homme-Machine :</p>
                            <p>conception d'interfaces adaptatives visant la réduction de la charge mentale et des frictions.</p>
                        </li>
                    </ul>
                </section>
                <section className='ux-skills'>
                    <h3>UX Research, UI Design & Accessibilité</h3>
                    <ul className='detail-skills-list'>
                        <li className='detailed-skill'>
                            <p className='title-detail-skill'>Recherche utilisateur & Cadrage :</p>
                            <p>entretiens qualitatifs, observations terrain, recueil des besoins, benchmarks et cadrage produit.</p>
                        </li>
                        <li className='detailed-skill'>
                            <p className='title-detail-skill'>Conception & Parcours : </p>
                            <p>personas, cartographies de parcours et de flux, architecture de l'information, wireframing, maquettage et prototypage.</p>
                        </li>
                        <li className='detailed-skill'>
                            <p className='title-detail-skill'>Facilitation & Design systems :</p>
                            <p>animation d'ateliers participatifs, démarches de design thinking, chartes graphiques et systèmes de composants modulaires.</p>
                        </li>
                        <li className='detailed-skill'>
                            <p className='title-detail-skill'>Accessibilité numérique :</p>
                            <p>conception inclusive et audits de conformité aux normes d'accessibilité.</p>
                        </li>
                    </ul>
                </section>
            </div>

            <div className='tools-part'>
                <div className="marquees-wrapper">
                    <p className="marquee-subtitle">Langages & Frameworks</p>
                    <TechMarquee items={languagesAndFrameworks} direction="left" />

                    <p className="marquee-subtitle" style={{ marginTop: '20px' }}>Outils, IA & Cloud</p>
                    <TechMarquee items={toolsAndCloud} direction="right" />
                </div>
            </div>
        </section>
    );
}