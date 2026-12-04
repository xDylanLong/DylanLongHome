import { pageMetadata } from "../site-metadata";

export const metadata = pageMetadata(
  "Contact | Dylan Long",
  "Contact Dylan Long, founder of SnapSnap, by email or on social media.",
  "/contact",
);

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
