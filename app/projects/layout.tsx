import { pageMetadata } from "../site-metadata";

export const metadata = pageMetadata(
  "Projects | Dylan Long",
  "Explore Dylan Long’s autonomous AI agents, video tools, and open-source work.",
  "/projects",
);

export default function ProjectsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
