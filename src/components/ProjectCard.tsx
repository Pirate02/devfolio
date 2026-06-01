import { ExternalLink, Terminal } from "lucide-react";

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={12} height={12}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

export interface Project {
  id: number;
  title: string;
  tagline: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  return (
    <article
      className="group relative flex flex-col overflow-hidden border border-[var(--color-border)] bg-[var(--color-card)] hover:border-[var(--color-accent-border)] transition-all duration-300 hover:-translate-y-1"
      style={{
        opacity: 0,
        animation: "fade-up 0.6s ease forwards",
        animationDelay: `${index * 100}ms`,
      }}
    >
      {/* Featured tag */}
      {project.featured && (
        <div className="absolute top-0 left-0 z-20">
          <div className="px-3 py-1 bg-[var(--color-accent)] text-[var(--color-accent-foreground)]"
            style={{ fontFamily: "var(--font-pixel-ui)", fontSize: "0.5rem", letterSpacing: "0.1em" }}>
            ★ FEATURED
          </div>
        </div>
      )}

      {/* Image */}
      <div className="relative overflow-hidden aspect-video bg-[var(--color-surface)]">
        {/* Scanlines */}
        <div className="absolute inset-0 z-10 pointer-events-none opacity-[0.12]"
          style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 4px)" }} />
        {/* Corner brackets */}
        <span className="absolute top-2 left-2 z-20 w-3 h-3 border-t border-l border-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span className="absolute top-2 right-2 z-20 w-3 h-3 border-t border-r border-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span className="absolute bottom-2 left-2 z-20 w-3 h-3 border-b border-l border-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span className="absolute bottom-2 right-2 z-20 w-3 h-3 border-b border-r border-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <img src={project.image} alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
        {/* Hover tint */}
        <div className="absolute inset-0 bg-[var(--color-accent)] opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Tagline */}
        <div className="flex items-center gap-1.5">
          <Terminal size={10} className="text-[var(--color-accent)]" />
          <span className="text-[8px] tracking-[0.2em] text-[var(--color-accent)]"
            style={{ fontFamily: "var(--font-pixel-ui)" }}>
            {project.tagline.toUpperCase()}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg text-[var(--color-foreground)] group-hover:text-[var(--color-accent)] transition-colors duration-200 leading-tight"
          style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-[var(--color-foreground-secondary)] leading-relaxed flex-1"
          style={{ fontFamily: "var(--font-body)" }}>
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className="badge-muted" style={{ fontFamily: "var(--font-mono)" }}>{tag}</span>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-[var(--color-border)]" />

        {/* Links */}
        <div className="flex gap-2 pt-0.5">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
              className="btn-primary flex-1 justify-center"
              style={{ fontFamily: "var(--font-pixel-ui)", fontSize: "0.55rem", letterSpacing: "0.08em" }}>
              <ExternalLink size={11} /> VISIT
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
              className="btn-ghost flex-1 justify-center"
              style={{ fontFamily: "var(--font-pixel-ui)", fontSize: "0.55rem", letterSpacing: "0.08em" }}>
              <GithubIcon /> SOURCE
            </a>
          )}
        </div>
      </div>

      {/* Bottom ember accent line */}
      <div className="h-[2px] bg-[var(--color-border)] relative overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-0 group-hover:w-full bg-[var(--color-accent)] transition-all duration-500" />
      </div>
    </article>
  );
};

export default ProjectCard;
