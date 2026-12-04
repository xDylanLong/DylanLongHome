"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "./language-provider";
import { OceanAudio } from "./ocean-audio";
import { SurfCursor } from "./surf-cursor";
import { dylanAvatar, siteCopy, socialLinks } from "../site-data";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const { nav } = siteCopy[language];
  const navItems = [["/", nav.home], ["/projects", nav.projects], ["/contact", nav.contact]] as const;

  return (
    <div className="site-frame">
      <a className="skip-link" href="#main-content">{nav.skip}</a>
      <header className="site-header">
        <Link className="wordmark" href="/">
          <Image className="wordmark-badge" {...dylanAvatar} alt="" unoptimized />
          <span>Dylan Long</span>
        </Link>
        <nav aria-label={nav.navigation}>
          {navItems.map(([href, label]) => (
            <Link aria-current={pathname === href ? "page" : undefined} href={href} key={href}>{label}</Link>
          ))}
        </nav>
        <div className="header-controls">
          <OceanAudio />
          <button className="language-toggle" type="button" lang={language === "en" ? "zh-CN" : "en"}
            aria-label={nav.switchLanguage} onClick={() => setLanguage(language === "en" ? "zh" : "en")}
          >
            {nav.language}
          </button>
        </div>
      </header>
      <main id="main-content" className="site-content" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <span className="footer-brand">© {new Date().getUTCFullYear()} Dylan Long</span>
        <div className="footer-socials">
          {socialLinks.map(social => (
            <a href={social.href} key={social.key} aria-label={social.label}>
              <Image src={social.icon} alt="" width={20} height={20} unoptimized />
            </a>
          ))}
        </div>
        <Link className="footer-contact" href="/contact">{nav.contact}</Link>
      </footer>
      <SurfCursor />
    </div>
  );
}
