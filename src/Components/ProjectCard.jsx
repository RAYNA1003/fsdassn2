import { useState } from "react";

function ProjectCard(props) {

    return (
        <article className="project-card">

            <img
                src={props.image}
                alt={props.title}
                className="project-image"
            />

            <div className="project-content">

                <h2>{props.title}</h2>

                <p>{props.description}</p>

                <span className="tech-stack">
                    {props.techStack}
                </span>

                <div className="project-buttons">
                    <button>
                        View Details
                    </button>
                </div>

            </div>

        </article>
    );
}

export default ProjectCard;