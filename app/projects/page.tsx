"use client";

import { AgentContact } from "../components/agent-contact";
import { useLanguage } from "../components/language-provider";
import { ProjectCard } from "../components/project-card";
import { coreAgents, otherProjects, siteCopy, videoProjects } from "../site-data";

const productProjects = otherProjects.filter(project => !project.href?.startsWith("https://github.com/"));
const openSourceProjects = otherProjects.filter(project => project.href?.startsWith("https://github.com/"));

export default function ProjectsPage() {
  const { language } = useLanguage();
  const copy = siteCopy[language].projects;
  const sections = [
    { id: "agents", title: copy.agents, projects: coreAgents },
    { id: "video", title: copy.video, projects: videoProjects },
    { id: "products", title: copy.products, projects: productProjects },
    { id: "open-source", title: copy.repos, projects: openSourceProjects },
  ];

  return (
    <div className="projects-page">
      <div className="page-intro">
        <h1>{copy.title}</h1>
        <nav className="project-navigation" aria-label={copy.sections}>
          {sections.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
        </nav>
      </div>
      {sections.map(({ id, title, projects }) => (
        <section id={id} key={id} className="project-section" aria-labelledby={`${id}-title`}>
          <h2 id={`${id}-title`}>{title}</h2>
          <div className={id === "agents" ? "project-grid agent-grid" : id === "video" ? "project-grid video-grid" : "project-grid"}>
            {projects.map(project => <ProjectCard key={project.id} project={project} language={language} />)}
          </div>
          {id === "agents" && <AgentContact language={language} />}
        </section>
      ))}
    </div>
  );
}
