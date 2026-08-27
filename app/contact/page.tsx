"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "../components/language-provider";
import { siteCopy, socialLinks } from "../site-data";

export default function ContactPage() {
  const { language } = useLanguage();
  const copy = siteCopy[language].contact;
  const [copied, setCopied] = useState(false);
  const email = "xdylanlong@gmail.com";
  const copyEmail = async () => { await navigator.clipboard?.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); };
  return <div className="route-page contact-page"><section className="page-intro"><p className="eyebrow">{copy.eyebrow}</p><h1>{copy.title}</h1><p>{copy.description}</p></section><section className="contact-core"><div className="contact-email-block"><Image src="/dylanlong-pet-badge.png" alt="" width={1254} height={1254} unoptimized /><div><span>{copy.emailLabel}</span><a href={`mailto:${email}`}>{email}</a><button type="button" onClick={copyEmail}>{copied ? copy.copied : copy.copyEmail}</button></div></div><div className="contact-social-block"><h2>{copy.socialTitle}</h2><p>{copy.socialDescription}</p><div className="contact-social-list">{socialLinks.map((social) => <a className="contact-social-link" href={social.href} key={social.key} target="_blank" rel="noreferrer"><Image src={social.icon} alt="" width={25} height={25} unoptimized /><span>{social.label[language]}</span><span className="arrow">↗</span></a>)}</div></div></section></div>;
}
