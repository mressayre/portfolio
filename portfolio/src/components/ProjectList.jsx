import './Projects.css'
import ProjectCard from './ProjectCard.jsx'
import { project_data_list } from '../data/projectData.js'

export default function ProjectList() {
    return(
        <section className='project-list'>
            <h2>My Projects</h2>
            {project_data_list.map(({ id, slug, title, description, img_src }) => (
                <ProjectCard
                    key={id}
                    slug = {slug}
                    id={id}
                    title={title}
                    description={description}
                    img_src={img_src}
                />
            ))}
        </section>
    )
}