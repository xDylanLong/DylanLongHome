import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "./components/language-provider";
import { SiteChrome } from "./components/site-chrome";
import { dylanAvatar, siteUrl, socialLinks } from "./site-data";
import { pageMetadata } from "./site-metadata";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const siteTitle = "Dylan Long - Founder of SnapSnap";
const siteDescription = "Dylan Long, founder of SnapSnap, builds autonomous AI agents and tools for video and everyday work.";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#dylan-long`,
      name: "Dylan Long",
      url: siteUrl,
      image: `${siteUrl}${dylanAvatar.src}`,
      jobTitle: "Founder of SnapSnap",
      sameAs: socialLinks.map((social) => social.href),
      worksFor: { "@id": `${siteUrl}/#snap-snap` },
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#snap-snap`,
      name: "SnapSnap",
      url: siteUrl,
      logo: `${siteUrl}/dylanlong-pet-badge.png`,
      founder: { "@id": `${siteUrl}/#dylan-long` },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: siteTitle,
      url: siteUrl,
      description: siteDescription,
      publisher: { "@id": `${siteUrl}/#dylan-long` },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata(siteTitle, siteDescription, "/"),
  applicationName: "Dylan Long",
  authors: [{ name: "Dylan Long", url: siteUrl }],
  creator: "Dylan Long",
  publisher: "Dylan Long",
  keywords: ["Dylan Long", "SnapSnap", "AI products", "social-media automation", "AI founder"],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  icons: {
    icon: { url: "/dylan-ip/icon.png", type: "image/png", sizes: "512x512" },
    apple: "/dylan-ip/icon.png",
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <LanguageProvider>
          <SiteChrome>
            {children}
          </SiteChrome>
        </LanguageProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
