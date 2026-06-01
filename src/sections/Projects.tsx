import { useEffect, useRef, useState } from "react";
import ProjectCard, { type Project } from "../components/ProjectCard";

const allProjects: Project[] = [
  {
    id: 1,
    title: "CosmosChat",
    tagline: "Real-time Messagin",
    description:
      "Full-stack chat app with WebSocket support, end-to-end encryption, rooms, DMs, and file sharing. Built for the dark web of human connection.",
    image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&q=80",
    tags: ["React", "Node.js", "Socket.io", "MongoDB", "TypeScript"],
    liveUrl: "https://github.com/pirate02",
    githubUrl: "https://github.com/pirate02",
    featured: true,
  },
  {
    id: 2,
    title: "PixelVault",
    tagline: "Developer Tool",
    description:
      "Browser-based code snippet manager with syntax highlighting, tag filtering, and one-click copy. For developers who hate losing good code.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    tags: ["React", "Vite", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://github.com/pirate02",
    githubUrl: "https://github.com/pirate02",
    featured: false,
  },
  {
    id: 3,
    title: "TerraAPI",
    tagline: "Backend System",
    description:
      "RESTful API boilerplate with JWT auth, RBAC, rate limiting, and full OpenAPI docs. Production-ready infrastructure, zero config headaches.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    tags: ["Express", "TypeScript", "PostgreSQL", "Docker", "Swagger"],
    liveUrl: "https://github.com/pirate02",
    githubUrl: "https://github.com/pirate02",
    featured: false,
  },
];

const allTags = ["ALL", ...Array.from(new Set(allProjects.flatMap((p) => p.tags)))];

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeTag, setActiveTag] = useState("ALL");
  const [visible, setVisible] = useState(false);

  const filtered = activeTag === "ALL"
    ? allProjects
    : allProjects.filter((p) => p.tags.includes(activeTag));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const fade = (delay = 0): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(18px)",
    transition: `opacity 0.65s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.65s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
  });

  return (
    <section id="projects" ref={sectionRef} className="relative py-12 px-6 overflow-hidden">

      {/* Ember glow — top right */}
      <div className="pointer-events-none absolute top-0 right-0 w-[500px] h-[400px] -z-10"
        style={{ background: "radial-gradient(ellipse at top right, rgba(255,107,26,0.06) 0%, transparent 65%)" }} />

      <div className="section">

        {/* Header */}
        <div style={fade(0)}>
          <span className="section-label" style={{ fontFamily: "var(--font-pixel-ui)" }}>
            // MY WORK
          </span>
        </div>
        <div style={fade(60)}>
          <h2 className="text-4xl md:text-5xl text-[var(--color-foreground)] mt-2 mb-2"
            style={{ fontFamily: "var(--font-pixel-ui)", fontWeight: 700 }}>
             
            Selected{" "}
            <span className="text-[var(--color-accent)]">Projects</span>
          </h2>
          <span className="accent-line" />
          <p className="text-[var(--color-foreground-secondary)] text-base max-w-lg leading-relaxed mb-10"
            style={{ fontFamily: "var(--font-body)" }}>
            Things I've built, shipped, and obsessed over. Each one a different problem —
            the same level of care.
          </p>
        </div>

        {/* Tag filter */}
        <div className="flex flex-wrap gap-2 mb-6" style={fade(120)}>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-3 py-1.5 text-[8px] tracking-[0.1em] border transition-all duration-150 cursor-pointer ${
                activeTag === tag
                  ? "bg-[var(--color-accent)] text-[var(--color-accent-foreground)] border-[var(--color-accent)]"
                  : "bg-transparent text-[var(--color-foreground-secondary)] border-[var(--color-border)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              }`}
              style={{ fontFamily: "var(--font-pixel-ui)" }}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Terminal counter */}
        <p className="text-[var(--color-foreground-muted)] text-[10px] mb-8 tracking-widest"
          style={{ fontFamily: "var(--font-mono)" }}>
          &gt; {filtered.length} project{filtered.length !== 1 ? "s" : ""} found
          <span className="animate-blink ml-0.5">_</span>
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="text-[var(--color-foreground-muted)]"
              style={{ fontFamily: "var(--font-pixel-ui)", fontSize: "0.65rem" }}>
              NO PROJECTS FOUND
            </p>
          </div>
        )}

        {/* CTA */}
        <div className="mt-14 flex justify-center" style={fade(400)}>
          <a href="https://github.com/pirate02" target="_blank" rel="noopener noreferrer"
            className="btn-ghost"
            style={{ fontFamily: "var(--font-pixel-ui)", fontSize: "0.6rem", letterSpacing: "0.08em" }}>
            VIEW ALL ON GITHUB →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
