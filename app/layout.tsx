import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "./components/language-provider";
import { SiteChrome } from "./components/site-chrome";
import { socialLinks } from "./site-data";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const siteUrl = "https://www.whoisdylanlong.com";
const siteTitle = "Dylan Long - Founder of SnapSnap";
const siteDescription = "Dylan Long is the founder of SnapSnap, building AI products for social-media workflows and teams.";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#dylan-long`,
      name: "Dylan Long",
      url: siteUrl,
      image: `${siteUrl}/dylanlong-pet-badge.png`,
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
  title: siteTitle,
  description: siteDescription,
  alternates: { canonical: "/" },
  applicationName: "Dylan Long",
  authors: [{ name: "Dylan Long", url: siteUrl }],
  creator: "Dylan Long",
  publisher: "Dylan Long",
  keywords: ["Dylan Long", "SnapSnap", "AI products", "social-media automation", "AI founder"],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/dylanlong-pet-badge.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.svg",
    apple: "/dylanlong-pet-badge.png",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: siteTitle,
    description: siteDescription,
    siteName: "Dylan Long",
    locale: "en_US",
    images: [{ url: "/dylanlong-character-surf.png", width: 1122, height: 1402, alt: "Dylan Long surfing while building an AI product" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/dylanlong-character-surf.png"],
  },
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
