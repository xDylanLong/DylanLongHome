"use client";

import Link from "next/link";
import { useLanguage } from "../components/language-provider";
import { ProjectCard } from "../components/project-card";
import { projects, siteCopy } from "../site-data";

export default function ProjectsPage() {
  const { language } = useLanguage();
  const copy = siteCopy[language].projects;
  return <div className="route-page projects-page"><section className="page-intro"><p className="eyebrow">{copy.eyebrow}</p><h1>{copy.title}</h1><div className="project-count"><strong>{projects.length}</strong><span>{copy.count}</span><span className="count-divider" /><span>{copy.openLabel}</span></div></section><section className="project-grid project-grid-all" aria-label="Projects">{projects.map((project) => <ProjectCard key={project.id} project={project} language={language} />)}</section><div className="route-bottom-link"><Link className="text-link" href="/contact">{siteCopy[language].contact.title} ↗</Link></div></div>;
}
