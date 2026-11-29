//import HeroSectionAbout from '../sections/about/HeroSectionAbout'
//import CtaSection from '../sections/about/CtaSection'
//import ParcoursSection from '../sections/about/ParcoursSection'
//import NonProSection from '../sections/about/NonProSection';

import './AboutPage.css';

export default function About() {
    return (
        <div className="about-container">
            <h2>A propos de moi</h2>
            <div className='intro-text-container'>
                <p>Salut! Moi c'est Melvin. Je design et conçoit des interfaces centrées sur l'humain.</p>
            </div>
            
            <div className='about-main'>
                <img className='img-melvin' src='./RESSAYRE Melvin 001.jpg'></img>

                <div className='about-paragraph'>
                    <p>Ingénieur diplômé de l'ENSC, j'ai un profil hybride à la croisée de l'UX design, de l'ergonomie cognitive et du développement logiciel. Je pars d'usage réels pour construire des interfaces intuitives, inclusives et innovantes.
                        Au cours de mon parcours, j'ai appris à faire le pont entre besoin utilisateurs & contraintes techniques. Ma démarche de conception commence toujours sur un problème, un besoin utilisateur. 
                        Je cherche avant tout à comprendre le contexte, les besoins, de manière à définir une structure globale de la solution. J'adopte une démarche scientifique pour comprendre le contexte global, en allant des représentations des utilisateurs jusqu'aux contraintes techniques.
                        Une fois la structure définie j'alterne entre design et développement, me permettant de le tester rapidement et améliorer le produit jusqu'à obtenir une version finale.
                    </p>
                    
                    <p>
                        Aujourd'hui je suis à la recherche de projets innovants et permettant de résoudre des problèmes concrets.
                        Mon profil hybride me permet de m'investir à différents niveaux :
                        <ul className='skills-list'>
                            <li>Product design</li>
                            <li>UX/UI Design & recherche utilisateurs</li>
                            <li>Développement full-stack</li>
                            <li>Product management</li>
                        </ul>
                    </p>
                    
                </div>
            </div>

            
        </div>
    );
}