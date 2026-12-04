import { siteCopy, type Language } from "../site-data";

const email = "support@snapsnaplabs.com";

export function AgentContact({ language }: { language: Language }) {
  return (
    <p className="agent-contact">
      {siteCopy[language].projects.agentContact}{" "}
      <a href={`mailto:${email}`}>{email}</a>
    </p>
  );
}
