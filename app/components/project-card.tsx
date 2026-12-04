import Image from "next/image";
import type { Language, Project } from "../site-data";

export function ProjectCard({ project, language }: { project: Project; language: Language }) {
  if (!project.href) {
    return (
      <article id={project.id} className={`project-card project-card-agent tone-${project.tone}`}>
        <div className="project-card-body">
          <h3>{project.title}</h3>
          <p>{project.description[language]}</p>
        </div>
      </article>
    );
  }

  return (
    <a id={project.id} className="project-card" href={project.href}>
      <div className={`project-card-media tone-${project.tone}`}>
        <Image src={project.image} alt="" width={1536} height={1024} unoptimized />
      </div>
      <div className="project-card-body">
        <h3>{project.title}<span className="arrow" aria-hidden="true">↗</span></h3>
        <p>{project.description[language]}</p>
      </div>
    </a>
  );
}
