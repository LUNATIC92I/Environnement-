import { renderMarkdown } from "@/lib/markdown";

/** Rendu d'un contenu éditorial Markdown (HTML échappé, voir lib/markdown). */
export function Prose({ source, className = "" }: { source: string; className?: string }) {
  return <div className={`prose ${className}`} dangerouslySetInnerHTML={{ __html: renderMarkdown(source) }} />;
}
