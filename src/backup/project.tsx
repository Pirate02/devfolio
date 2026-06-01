import { useEffect, useRef, useState } from "react";
import { Cpu } from "lucide-react";
import ProjectCard, { type Project } from "../components/ProjectCard";

// ── Sample Projects — replace with your real ones ─────────────────────────────
const allProjects: Project[] = [
  {
    id: 1,
    title: "CosmosChat",
    tagline: "Real-time Messaging",
    description:
      "A full-stack real-time chat application with WebSocket support, end-to-end encryption, and a cosmic dark UI. Rooms, DMs, and file sharing all in one place.",
    image:
      "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&q=80",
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
      "A browser-based code snippet manager with syntax highlighting, tag filtering, and one-click copy. Built for developers who hate losing useful code snippets.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    tags: ["React", "Vite", "Tailwind CSS", "localStorage"],
    liveUrl: "https://github.com/pirate02",
    githubUrl: "https://github.com/pirate02",
    featured: false,
  },
  {
    id: 3,
    title: "TerraAPI",
    tagline: "Backend System",
    description:
      "A RESTful API boilerplate with JWT authentication, role-based access control, rate limiting, and full OpenAPI documentation. Production-ready from day one.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    tags: ["Express", "TypeScript", "PostgreSQL", "Docker", "Swagger"],
    liveUrl: "https://github.com/pirate02",
    githubUrl: "https://github.com/pirate02",
    featured: false,
  },
];

// ── All unique tags for filter ─────────────────────────────────────────────────
const allTags = [
  "All",
  ...Array.from(new Set(allProjects.flatMap((p) => p.tags))),
];

// ── Projects Section ───────────────────────────────────────────────────────────
const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeTag, setActiveTag] = useState("All");
  const [visible, setVisible] = useState(false);

  const filtered =
    activeTag === "All"
      ? allProjects
      : allProjects.filter((p) => p.tags.includes(activeTag));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Ambient ember glow — top right */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-[500px] h-[400px] -z-10"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(255,107,26,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="section">
        {/* ── Header ── */}
        <div
          className="mb-14"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.7s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          {/* Section label */}
          <div className="flex items-center gap-2 mb-3">
            <Cpu size={12} className="text-[var(--color-accent)]" />
            <span
              className="section-label"
              style={{ fontFamily: "var(--font-pixel-ui)" }}
            >
              My Work
            </span>
          </div>

          <h2
            className="text-4xl md:text-5xl text-[var(--color-foreground)] mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Selected{" "}
            <span className="text-[var(--color-accent)]">Projects</span>
          </h2>
          <span className="accent-line" />

          <p
            className="text-[var(--color-foreground-secondary)] text-base max-w-xl leading-relaxed"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Things I've built, shipped, and obsessed over. Each one a different
            problem, the same level of care.
          </p>
        </div>

        {/* ── Tag Filter ── */}
        <div
          className="flex flex-wrap gap-2 mb-12"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(16px)",
            transition: "all 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s",
          }}
        >
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem" }}
              className={`px-3 py-1.5 rounded-md border text-xs tracking-wide transition-all duration-200 cursor-pointer ${activeTag === tag
                  ? "bg-[var(--color-accent)] text-[var(--color-accent-foreground)] border-[var(--color-accent)]"
                  : "bg-transparent text-[var(--color-foreground-secondary)] border-[var(--color-border)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* ── Project count ── */}
        <p
          className="text-[var(--color-foreground-muted)] text-xs mb-8 tracking-widest"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          {`> ${filtered.length} project${filtered.length !== 1 ? "s" : ""} found`}
          <span className="animate-blink ml-0.5">_</span>
        </p>

        {/* ── Grid ── */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 text-[var(--color-foreground-muted)]">
            <p
              style={{ fontFamily: "var(--font-pixel-ui)", fontSize: "0.7rem" }}
            >
              NO PROJECTS FOUND
            </p>
          </div>
        )}

        {/* ── Footer CTA ── */}
        <div
          className="mt-16 flex justify-center"
          style={{
            opacity: visible ? 1 : 0,
            transition: "all 0.7s ease 0.5s",
          }}
        >
          <a
            href="https://github.com/pirate02"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
            style={{ fontFamily: "var(--font-pixel-ui)", fontSize: "0.6rem" }}
          >
            View All on GitHub →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
