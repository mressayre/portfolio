import { Link } from 'react-router-dom';
import './Projects.css';

export default function ProjectCard({ slug, defaultLink = '/projects/oriame', title, description, img_src }) {
    const targetUrl = slug ? `/projects/${slug}` : defaultLink;

    return (
        <Link to={targetUrl} className="project-card">
            <img
                src={img_src || 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80'}
                alt={title}
            />
            <div className="project-card-content">
                <h3>{title}</h3>
                <p className="texte-survol">{description}</p>
            </div>
        </Link>
    );
}