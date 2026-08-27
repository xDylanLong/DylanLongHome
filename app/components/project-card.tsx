import Image from "next/image";
import type { Language, Project } from "../site-data";

export function ProjectCard({ project, language }: { project: Project; language: Language }) {
  const isPublicRepo = project.href.startsWith("https://github.com/");
  return <a className="project-card" href={project.href} target="_blank" rel="noreferrer"><div className={`project-card-media tone-${project.tone} ${project.image ? "has-image" : "has-mark"}`}>{project.image ? <Image src={project.image} alt="" width={1536} height={1024} unoptimized /> : <span className="project-mark">{project.title.slice(0, 2).toUpperCase()}</span>}</div><div className="project-card-body"><div className="project-card-top"><span className="project-year">{project.year}</span><span className="project-status open">{isPublicRepo ? (language === "en" ? "Open source" : "开源") : (language === "en" ? "Live product" : "产品主页")}</span></div><h3>{project.title}</h3><p>{project.description[language]}</p><div className="project-card-foot"><span>{project.type[language]}</span><span className="arrow">↗</span></div></div></a>;
}
