"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "./language-provider";
import { OceanAudio } from "./ocean-audio";
import { SurfCursor } from "./surf-cursor";
import { siteCopy, socialLinks } from "../site-data";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const copy = siteCopy[language];
  const navItems = [["/", copy.nav.home], ["/projects", copy.nav.projects], ["/contact", copy.nav.contact]] as const;
  return <div className="site-frame">
    <header className="site-header"><Link className="wordmark" href="/" aria-label="Dylan Long home"><Image className="wordmark-badge" src="/dylanlong-pet-badge.png" alt="" width={1254} height={1254} unoptimized /><span>Dylan Long</span></Link><nav aria-label="Primary navigation">{navItems.map(([href, label]) => <Link aria-current={pathname === href ? "page" : undefined} className={pathname === href ? "is-active" : ""} href={href} key={href}>{label}</Link>)}</nav><div className="header-controls"><OceanAudio /><button className="language-toggle" type="button" onClick={() => setLanguage(language === "en" ? "zh" : "en")} aria-label={`Switch language to ${copy.nav.language}`} aria-pressed={language === "zh"}>{copy.nav.language}</button></div></header>
    <main id="main-content" className="site-content">{children}</main>
    <footer className="site-footer"><div className="footer-brand"><Image src="/dylanlong-pet-badge.png" alt={copy.shared.badgeAlt} width={1254} height={1254} unoptimized /><span>{copy.footer.line}</span></div><div className="footer-socials">{socialLinks.map((social) => <a href={social.href} key={social.key} target="_blank" rel="noreferrer" aria-label={social.label[language]}><Image src={social.icon} alt="" width={20} height={20} unoptimized /></a>)}</div><div className="footer-meta"><span>{copy.footer.rights}</span><Link href="/contact">{copy.nav.contact} ↗</Link></div></footer>
    <SurfCursor />
  </div>;
}
