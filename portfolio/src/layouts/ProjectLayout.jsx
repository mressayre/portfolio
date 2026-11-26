import './ProjectLayout.css';

export default function ProjectLayout({ title, date, role, company, children }) {
    return (
        <div className="project-page-layout">
            <aside className="project-sidebar">
                <h2>{title}</h2>
                {date && <p className="project-meta"><span><strong>Date :</strong> {date}</span></p>}
                {role && <p className="project-meta"><span><strong>Rôle :</strong> {role}</span></p>}
                {company && <p className="project-meta"><span><strong>Contexte :</strong> {company}</span></p>}
            </aside>

            <section className="project-main-content">
                {children}
            </section>
        </div>
    );
}