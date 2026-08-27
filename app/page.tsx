"use client";

import Image from "next/image";
import Link from "next/link";
import { ProjectCard } from "./components/project-card";
import { useLanguage } from "./components/language-provider";
import { featuredProjectIds, projects, siteCopy, socialLinks } from "./site-data";

function Arrow() { return <span aria-hidden="true" className="arrow">↗</span>; }

export default function Home() {
  const { language } = useLanguage();
  const baseCopy = siteCopy[language];
  const copy = language === "zh" ? { ...baseCopy, home: { ...baseCopy.home, title: "把 AI 做成产品\n服务真实工作，\n不只做玩具。", description: [baseCopy.home.description[3], baseCopy.home.description[0], baseCopy.home.description[1], baseCopy.home.description[2]] } } : { ...baseCopy, home: { ...baseCopy.home, title: "I build AI products\nfor real-world work,\nnot just demos." } };
  const projectsById = new Map(projects.map((project) => [project.id, project]));
  const featuredProjects = featuredProjectIds.map((id) => projectsById.get(id)).filter((project): project is (typeof projects)[number] => Boolean(project));
  return <div className="route-page home-page">
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-copy reveal reveal-first"><p className="eyebrow">{copy.home.eyebrow}</p><h1 id="hero-title">{copy.home.title.split("\n").map((line) => <span className="hero-title-line" key={line}>{line}</span>)}</h1><ul className="hero-description">{copy.home.description.map((line) => <li key={line.lead}><strong>{line.lead}</strong><span>{line.trust}</span></li>)}</ul><div className="hero-actions"><Link className="button button-primary" href="/projects">{copy.home.projectsCta} <Arrow /></Link><Link className="button button-secondary" href="/contact">{copy.home.contactCta} <Arrow /></Link></div><div className="hero-socials" aria-label={copy.home.socialLabel}>{socialLinks.slice(0, 3).map((social) => <a className="social-chip" href={social.href} key={social.key} target="_blank" rel="noreferrer"><Image src={social.icon} alt="" width={18} height={18} unoptimized /><span>{social.label[language]}</span><Arrow /></a>)}</div></div>
      <figure className="hero-visual reveal"><div className="hero-image-frame"><Image src="/dylanlong-character-surf.png" alt={copy.home.heroAlt} width={1122} height={1402} priority unoptimized sizes="(max-width: 767px) 100vw, 48vw" /></div><figcaption>{copy.home.heroCaption}</figcaption></figure>
    </section>
    <section className="story-section" aria-label={language === "zh" ? "Dylan Long 与 SnapSnap" : "Dylan Long and SnapSnap"}>
      <article className="story-panel story-panel-personal">
        <div className="story-panel-header"><p className="eyebrow">01 / DylanLong</p><span className="story-panel-tag">{copy.home.personalTag}</span></div>
        <div className="story-personal-copy"><h2 className="personal-name">DylanLong</h2><p className="personal-role">{copy.home.personalEyebrow} · SnapSnap</p><p className="personal-experience">{copy.home.personalTitle}</p><p>{copy.home.personalDescription}</p></div>
        <div className="story-personal-gallery"><figure className="story-personal-image-main"><Image src="/dylanlong-standing-board.png" alt="DylanLong standing with a surfboard and Mac laptop" width={1024} height={1536} unoptimized /></figure><div className="story-personal-image-stack"><figure><Image src="/dylanlong-standing-beach.png" alt="DylanLong standing on a beach with a surfboard and Mac laptop" width={1024} height={1536} unoptimized /></figure><figure><Image src="/dylanlong-standing-workspace.png" alt="DylanLong standing in a workspace with a surfboard and Mac laptop" width={1024} height={1536} unoptimized /></figure></div></div>
        <div className="experience-grid">{copy.home.experienceStats.map((stat) => <div className="experience-stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div>
        <div className="role-line" aria-label={copy.home.roleLabel}>{copy.home.roles.map((role, index) => <span key={role}>{index > 0 && <i aria-hidden="true">→</i>}{role}</span>)}</div>
      </article>
      <article className="story-panel story-panel-company">
        <div className="story-panel-header"><p className="eyebrow">02 / {copy.home.companyEyebrow}</p><span className="story-panel-tag">{copy.home.companyTag}</span></div>
        <p className="company-description">{copy.home.companyDescription}</p>
        <ol className="company-path">{copy.home.companyPath.map((step, index) => <li key={step}><span className="company-path-number">0{index + 1}</span><span>{step}</span></li>)}</ol>
        <div className="mission-note"><span>{copy.home.missionLabel}</span><strong>{copy.home.mission}</strong></div>
        <div className="story-photo-strip"><figure><Image src="/snap-snap-cafe-team.png" alt={copy.home.companyImageAlt} width={1536} height={1024} unoptimized /></figure><figure><Image src="/dylanlong-product-wave.png" alt="A SnapSnap product experiment" width={1536} height={1024} unoptimized /></figure></div>
      </article>
    </section>
    <section className="section-block featured-section" aria-labelledby="featured-title"><div className="section-heading section-heading-row"><div><p className="eyebrow">{copy.home.featuredEyebrow}</p><h2 id="featured-title">{copy.home.featuredTitle}</h2><p className="section-lede">{copy.home.featuredDescription}</p></div><Link className="text-link" href="/projects">{copy.home.allProjects} <Arrow /></Link></div><div className="project-grid project-grid-featured">{featuredProjects.map((project) => <ProjectCard key={project.id} project={project} language={language} />)}</div></section>
    <section className="home-scene-section" aria-labelledby="scene-title"><div className="scene-image-frame"><Image src="/dylanlong-mac-surf.png" alt={copy.home.sceneAlt} width={1536} height={1024} unoptimized sizes="(max-width: 767px) 100vw, 58vw" /></div><div className="scene-copy"><p className="eyebrow">{copy.home.sceneEyebrow}</p><h2 id="scene-title">{copy.home.sceneTitle}</h2><p>{copy.home.sceneDescription}</p></div></section>
  </div>;
}
