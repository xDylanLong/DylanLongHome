"use client";

import Image from "next/image";
import Link from "next/link";
import { AgentContact } from "./components/agent-contact";
import { ProjectCard } from "./components/project-card";
import { useLanguage } from "./components/language-provider";
import { coreAgents, homeHeroImage, siteCopy, socialLinks, videoProjects } from "./site-data";

export default function Home() {
  const { language } = useLanguage();
  const { home: copy, nav } = siteCopy[language];

  return (
    <div className="home-page">
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-copy reveal">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1 id="hero-title">{copy.title}</h1>
          <p className="hero-description">{copy.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#featured-projects">{copy.viewWork}</a>
            <Link className="button button-secondary" href="/contact">{nav.contact}</Link>
          </div>
        </div>
        <figure className="hero-visual reveal">
          <div className="hero-image-frame">
            <Image {...homeHeroImage} alt={copy.heroAlt} priority unoptimized />
          </div>
          <figcaption>{copy.heroCaption}</figcaption>
        </figure>
      </section>

      <section id="featured-projects" className="section-block featured-section" aria-labelledby="featured-title">
        <div className="section-heading section-heading-row">
          <h2 id="featured-title">{copy.featuredTitle}</h2>
          <Link className="text-link" href="/projects">{copy.allProjects} <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="project-grid agent-grid">
          {coreAgents.map(project => <ProjectCard key={project.id} project={project} language={language} />)}
        </div>
        <AgentContact language={language} />
        <div className="project-grid video-grid">
          {videoProjects.map(project => <ProjectCard key={project.id} project={project} language={language} />)}
        </div>
      </section>

      <section className="story-section" aria-label={copy.storyLabel}>
        <article className="story-panel story-panel-personal">
          <div className="story-personal-copy">
            <h2 className="personal-name">Dylan Long</h2>
            <p className="personal-experience">{copy.personalTitle}</p>
            <p>{copy.personalDescription}</p>
          </div>
          <div className="story-personal-gallery">
            <figure className="story-personal-image-main">
              <Image src="/dylan-ip/prototype-wall.webp" alt={copy.personalImageAlt} width={1122} height={1402} unoptimized />
            </figure>
            <div className="story-personal-image-stack">
              <figure><Image src="/dylan-ip/camera-bench.webp" alt={copy.hardwareImageAlt} width={1400} height={1050} unoptimized /></figure>
              <figure><Image src="/dylan-ip/creator-desk.webp" alt={copy.creatorImageAlt} width={1400} height={1050} unoptimized /></figure>
            </div>
          </div>
          <dl className="experience-grid">
            {copy.experienceStats.map(stat => (
              <div className="experience-stat" key={stat.label}>
                <dt>{stat.label}</dt><dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
          <div className="role-line" aria-label={copy.roleLabel}>
            {copy.roles.map((role, index) => <span key={role}>{index > 0 && <i aria-hidden="true">→</i>}{role}</span>)}
          </div>
        </article>
        <article className="story-panel story-panel-company">
          <h2 className="personal-name">SnapSnap</h2>
          <p className="company-description">{copy.companyDescription}</p>
          <ol className="company-path">
            {copy.companyPath.map((step, index) => (
              <li key={step}><span className="company-path-number" aria-hidden="true">0{index + 1}</span>{step}</li>
            ))}
          </ol>
          <div className="story-photo-strip">
            <figure><Image src="/dylan-ip/team-table.webp" alt={copy.companyImageAlt} width={1400} height={1050} unoptimized /></figure>
            <figure><Image src="/dylan-ip/module-test.webp" alt={copy.experimentImageAlt} width={1254} height={1254} unoptimized /></figure>
          </div>
        </article>
      </section>

      <section className="home-scene-section" aria-labelledby="scene-title">
        <div className="scene-image-frame">
          <Image src="/dylan-ip/launch-by-sea.webp" alt={copy.sceneAlt} width={1400} height={933} unoptimized />
        </div>
        <div className="scene-copy">
          <h2 id="scene-title">{copy.sceneTitle}</h2>
          <p>{copy.sceneDescription}</p>
          <div className="hero-socials" role="group" aria-label={copy.socialLabel}>
            {socialLinks.map(social => (
              <a className="social-chip" href={social.href} key={social.key}>
                <Image src={social.icon} alt="" width={18} height={18} unoptimized />
                {social.label}<span className="arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
