"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "../components/language-provider";
import { dylanAvatar, siteCopy, socialLinks } from "../site-data";

const email = "xdylanlong@gmail.com";

export default function ContactPage() {
  const { language } = useLanguage();
  const copy = siteCopy[language].contact;
  const [copyStatus, setCopyStatus] = useState<"idle" | "success" | "error">("idle");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("success");
    } catch {
      setCopyStatus("error");
    }
  };

  return (
    <div className="contact-page">
      <div className="page-intro"><h1>{copy.title}</h1></div>
      <div className="contact-core">
        <section className="contact-email-block" aria-labelledby="email-title">
          <Image {...dylanAvatar} alt="" unoptimized />
          <div>
            <h2 id="email-title">{copy.emailLabel}</h2>
            <a href={`mailto:${email}`}>{email}</a>
            <button type="button" onClick={copyEmail}>{copy.copyEmail}</button>
            <p className="copy-status" role="status">
              {copyStatus === "success" ? copy.copied : copyStatus === "error" ? copy.copyError : ""}
            </p>
          </div>
        </section>
        <section className="contact-social-block" aria-labelledby="social-title">
          <h2 id="social-title">{copy.socialTitle}</h2>
          <div className="contact-social-list">
            {socialLinks.map(social => (
              <a className="contact-social-link" href={social.href} key={social.key}>
                <Image src={social.icon} alt="" width={25} height={25} unoptimized />
                {social.label}<span className="arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
