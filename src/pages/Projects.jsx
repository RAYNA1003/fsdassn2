import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects";

function Projects() {

    return (
        <main>

            <section className="projects-section">
<div className="projects-heading">
            <h1>My Projects</h1>
</div>
               <div className="projects-container">

                {projects.map((project) => (

                    <ProjectCard className="project-card"
                        key={project.id}
                        title={project.title}
                        description={project.description}
                        techStack={project.techStack}
                        image={project.image}
                        link={project.link}
                    />

                ))}
                </div>

            </section>

        </main>
    );
}

export default Projects;