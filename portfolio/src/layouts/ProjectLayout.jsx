import './ProjectLayout.css';

export default function ProjectLayout({ title, date, role, company, children }) {
    return (
        <div className="project-page-layout">
            <aside className="project-sidebar">
                <h2>{title}</h2>
                {date && <p className="project-meta"><strong>Date :</strong> {date}</p>}
                {role && <p className="project-meta"><strong>Rôle :</strong> {role}</p>}
                {company && <p className="project-meta"><strong>Contexte :</strong> {company}</p>}
            </aside>

            <section className="project-main-content">
                {children}
            </section>
        </div>
    );
}