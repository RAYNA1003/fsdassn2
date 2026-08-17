import { useParams } from "react-router-dom";
import projects from "../data/projects";

function ProjectDetails() {

    const { projectId } = useParams();

    const project = projects.find(
        (item) => item.id === Number(projectId)
    );

    return (
        <main>

            <h1>{project.title}</h1>

            <p>{project.description}</p>

            <p>{project.techStack}</p>

        </main>
    );
}

export default ProjectDetails;