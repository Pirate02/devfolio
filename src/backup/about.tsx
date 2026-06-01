import { useEffect, useRef } from "react";
import { Code2, Layers, Zap } from "lucide-react";

const skills = [
  {
    category: "Frontend",
    icon: <Layers size={14} />,
    items: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Vite"],
  },
  {
    category: "Backend",
    icon: <Code2 size={14} />,
    items: ["Node.js", "Express", "REST APIs", "PostgreSQL", "MongoDB"],
  },
  {
    category: "Tools",
    icon: <Zap size={14} />,
    items: ["Git", "Docker", "Figma", "Linux", "VS Code"],
  },
];

const stats = [
  { val: "2+", label: "Years building" },
  { val: "20+", label: "Projects shipped" },
  { val: "∞", label: "Bugs squashed" },
];

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll<HTMLElement>(".reveal").forEach((el, i) => {
            setTimeout(() => {
              el.style.opacity = "1";
              el.style.transform = "translateY(0)";
            }, i * 110);
          });
        }
      },
      { threshold: 0.12 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const revealStyle: React.CSSProperties = {
    opacity: 0,
    transform: "translateY(22px)",
    transition: "opacity 0.65s cubic-bezier(0.16,1,0.3,1), transform 0.65s cubic-bezier(0.16,1,0.3,1)",
  };

  return (
    <section id="about" ref={sectionRef} className="relative py-32 px-6 overflow-hidden">

      {/* Ember glow — bottom left */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 w-[480px] h-[360px] -z-10"
        style={{ background: "radial-gradient(ellipse at bottom left, rgba(255,107,26,0.07) 0%, transparent 70%)" }}
      />

      <div className="section">

        {/* Section label */}
        <div className="reveal mb-3 flex items-center gap-2" style={revealStyle}>
          <span className="section-label" style={{ fontFamily: "var(--font-pixel-ui)" }}>
            About Me
          </span>
        </div>

        {/* Heading */}
        <div className="reveal mb-2" style={revealStyle}>
          <h2
            className="text-4xl md:text-5xl text-[var(--color-foreground)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            The human behind
            <br />
            <span className="text-[var(--color-accent)]">the terminal.</span>
          </h2>
        </div>

        <div className="reveal mb-12" style={revealStyle}>
          <span className="accent-line" />
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left — bio */}
          <div className="space-y-6">
            <p
              className="reveal text-[var(--color-foreground-secondary)] text-base leading-relaxed"
              style={{ ...revealStyle, fontFamily: "var(--font-body)" }}
            >
              I'm{" "}
              <span className="text-[var(--color-foreground)] font-semibold">
                Rana Dorje Tamang
              </span>
              , a software engineer from Nepal who builds things that live at the
              intersection of clean code and intentional design. I care deeply about
              the details — the ones most people don't notice, but everyone feels.
            </p>

            <p
              className="reveal text-[var(--color-foreground-muted)] text-sm leading-relaxed"
              style={{ ...revealStyle, fontFamily: "var(--font-body)" }}
            >
              Whether I'm architecting a backend system or fine-tuning a hover
              animation, I bring the same focus to every layer of the stack. Currently
              exploring real-time systems, creative UIs, and the boundaries of what
              the web can feel like.
            </p>

            {/* Available badge */}
            <div className="reveal flex items-center gap-3 pt-2" style={revealStyle}>
              <span className="badge-accent" style={{ fontFamily: "var(--font-pixel-ui)", fontSize: "0.55rem" }}>
                <span className="relative flex h-1.5 w-1.5 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--color-accent)]" />
                </span>
                Available for work
              </span>
            </div>

            {/* Stats */}
            <div
              className="reveal grid grid-cols-3 gap-4 pt-6 border-t border-[var(--color-border)]"
              style={revealStyle}
            >
              {stats.map(({ val, label }) => (
                <div key={label} className="space-y-1">
                  <div
                    className="text-2xl font-bold text-[var(--color-accent)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {val}
                  </div>
                  <div
                    className="text-[0.65rem] text-[var(--color-foreground-muted)] tracking-wider uppercase"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — skill cards */}
          <div className="space-y-4">
            {skills.map(({ category, icon, items }, ci) => (
              <div
                key={category}
                className="reveal card group hover:border-[var(--color-accent-border)] transition-colors duration-300"
                style={{ ...revealStyle, transitionDelay: `${ci * 80}ms` }}
              >
                {/* Card header */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[var(--color-accent)]">{icon}</span>
                  <span
                    className="text-[0.6rem] tracking-[0.2em] uppercase text-[var(--color-accent)]"
                    style={{ fontFamily: "var(--font-pixel-ui)" }}
                  >
                    {category}
                  </span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="badge-muted hover:border-[var(--color-accent-border)] hover:text-[var(--color-accent)] transition-colors duration-200 cursor-default"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Accent line grows on hover */}
                <div className="mt-4 h-px bg-[var(--color-border)] relative overflow-hidden">
                  <div className="absolute inset-y-0 left-0 w-0 group-hover:w-full bg-[var(--color-accent)] transition-all duration-500 opacity-40" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
