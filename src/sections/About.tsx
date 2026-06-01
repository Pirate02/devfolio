import { useEffect, useRef } from "react";
import { Code2, Layers, Zap } from "lucide-react";

const skillSets = [
  {
    category: "Frontend",
    icon: <Layers size={12} />,
    items: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Vite"],
  },
  {
    category: "Backend",
    icon: <Code2 size={12} />,
    items: ["Node.js", "Express", "REST APIs", "PostgreSQL", "MongoDB"],
  },
  {
    category: "DevOps / Tools",
    icon: <Zap size={12} />,
    items: ["Docker", "Linux", "Git", "Figma", "Vercel"],
  },
];

const timeline = [
  { year: "2022", event: "Wrote first line of code. Refused to stop." },
  { year: "2023", event: "Built first full-stack app. Deployed at 3am." },
  { year: "2024", event: "Shipped 20+ projects. Obsession unlocked." },
  { year: "NOW", event: "Building in public. Always learning." },
];

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll<HTMLElement>(".reveal").forEach((el, i) => {
          setTimeout(() => {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
          }, i * 90);
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const r: React.CSSProperties = {
    opacity: 0,
    transform: "translateY(20px)",
    transition: "opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1)",
  };

  return (
    <section id="about" ref={sectionRef} className="relative py-12 px-6 overflow-hidden">

      {/* Ember glow */}
      <div className="pointer-events-none absolute bottom-0 left-0 w-[500px] h-[400px] -z-10"
        style={{ background: "radial-gradient(ellipse at bottom left, rgba(255,107,26,0.06) 0%, transparent 65%)" }} />

      {/* Scanline texture */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.015]"
        style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, #ff6b1a 3px, #ff6b1a 4px)" }} />

      <div className="section">

        {/* ── Section header ── */}
        <div className="reveal mb-2" style={r}>
          <span className="section-label font-pixel-ui">
            // ABOUT ME
          </span>
        </div>
        <div className="reveal mb-2" style={r}>
          <h2 className="text-4xl md:text-5xl text-foreground font-pixel-ui font-display-700"
            >
            The human behind
            <br />
            <span className="text-accent">the terminal.</span>
          </h2>
        </div>
        <div className="reveal mb-14" style={r}>
          <span className="accent-line" />
        </div>

        {/* ── Main grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* LEFT — bio + timeline (3 cols) */}
          <div className="lg:col-span-3 space-y-10">

            {/* Bio */}
            <div className="space-y-4">
              <p className="reveal text-[var(--color-foreground-secondary)] text-base leading-relaxed"
                style={{ ...r, fontFamily: "var(--font-body)" }}>
                I'm{" "}
                <span className="text-[var(--color-foreground)] font-semibold">Rana Dorje Tamang</span>,
                a software engineer from Nepal who builds at the intersection of clean code and
                intentional design. I care about the details — the ones most people don't notice,
                but everyone feels.
              </p>
              <p className="reveal text-[var(--color-foreground-muted)] text-sm leading-relaxed"
                style={{ ...r, fontFamily: "var(--font-body)" }}>
                Whether architecting a backend system or obsessing over a hover animation, I bring
                the same focus to every layer of the stack. Currently exploring real-time systems
                and the creative edges of the web.
              </p>

              {/* Available badge */}
              <div className="reveal pt-1" style={r}>
                <span className="badge-accent inline-flex items-center gap-2"
                  style={{ fontFamily: "var(--font-pixel-ui)", fontSize: "0.55rem" }}>
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--color-accent)]" />
                  </span>
                  AVAILABLE FOR WORK
                </span>
              </div>
            </div>

            {/* Timeline */}
            <div className="reveal space-y-0" style={r}>
              <p className="text-[9px] tracking-[0.2em] text-[var(--color-foreground-muted)] mb-4"
                style={{ fontFamily: "var(--font-pixel-ui)" }}>
                &gt; JOURNEY.LOG
              </p>
              <div className="border-l border-[var(--color-border)] ml-2 space-y-0">
                {timeline.map(({ year, event } ) => (
                  <div key={year} className="relative pl-6 pb-6 last:pb-0">
                    {/* Dot */}
                    <span className="absolute -left-[5px] top-[3px] w-2.5 h-2.5 border border-[var(--color-accent)] bg-[var(--color-background)]"
                      style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }} />
                    <div className="flex items-baseline gap-3">
                      <span className="text-[var(--color-accent)] text-[9px] shrink-0"
                        style={{ fontFamily: "var(--font-pixel-ui)" }}>{year}</span>
                      <span className="text-[var(--color-foreground-secondary)] text-sm"
                        style={{ fontFamily: "var(--font-terminal)", fontSize: "16px" }}>{event}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — skill cards (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <p className="reveal text-[9px] tracking-[0.2em] text-[var(--color-foreground-muted)] mb-4"
              style={{ ...r, fontFamily: "var(--font-pixel-ui)" }}>
              &gt; TECH.STACK
            </p>
            {skillSets.map(({ category, icon, items }, ci) => (
              <div key={category}
                className="reveal card group hover:border-[var(--color-accent-border)] transition-colors duration-300"
                style={{ ...r, transitionDelay: `${ci * 70}ms` }}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[var(--color-accent)]">{icon}</span>
                  <span className="text-[9px] tracking-[0.2em] uppercase text-[var(--color-accent)]"
                    style={{ fontFamily: "var(--font-pixel-ui)" }}>{category}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <span key={item} className="badge-muted hover:border-[var(--color-accent-border)] hover:text-[var(--color-accent)] transition-colors duration-150 cursor-default"
                      style={{ fontFamily: "var(--font-mono)" }}>{item}</span>
                  ))}
                </div>
                {/* Sweep line */}
                <div className="mt-3 h-px bg-[var(--color-border)] relative overflow-hidden">
                  <div className="absolute inset-y-0 left-0 w-0 group-hover:w-full bg-[var(--color-accent)] transition-all duration-500 opacity-50" />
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
