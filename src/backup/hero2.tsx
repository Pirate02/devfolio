import PixelAvatar from "../components/PixelAvatar";
import TypewriterRole from "../components/TypewriterRole";

// Shared clip-path for pixel-cut corners
const CLIP = "polygon(8px 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 8px)";

const CHIPS = [
  "REACT", "TYPESCRIPT", "TAILWIND", "PYTHON", "C++",
  "NEXTJS", "NODEJS", "MONGO-DB", "POSTGRESQL", "SUPABASE",
  "DOCKER", "LINUX", "GIT", "FIGMA", "VERCEL",
];

const Hero = () => {
  return (
    <section className="relative flex-1 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-20 py-24 px-6 w-full mx-auto max-w-[1200px]">

      {/* Subtle grid overlay — cosmic terminal feel */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(var(--color-accent) 1px, transparent 1px), linear-gradient(90deg, var(--color-accent) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* ── LEFT COLUMN ── */}
      <div className="flex flex-col gap-7">

        {/* Status chip */}
        <div
          className="animate-fade-in inline-flex items-center gap-2 w-fit px-3 py-[6px]"
          style={{
            clipPath: CLIP,
            background: "rgba(255,107,26,0.07)",
            border: "1px solid rgba(255,107,26,0.25)",
            animationDelay: "0ms",
          }}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--color-accent)]" />
          </span>
          <span
            className="text-[9px] tracking-[0.18em] text-[var(--color-accent)]"
            style={{ fontFamily: "var(--font-pixel-ui)" }}
          >
            SOFTWARE ENGINEER
          </span>
        </div>

        {/* Name heading */}
        <div className="animate-fade-in" style={{ animationDelay: "80ms" }}>
          <p
            className="text-[var(--color-foreground-muted)] text-[10px] tracking-[0.25em] mb-2"
            style={{ fontFamily: "var(--font-pixel-ui)" }}
          >
            &gt; HELLO, I'M
          </p>
          <h1
            className="text-[clamp(36px,6vw,72px)] leading-[1.05] tracking-tight text-[var(--color-foreground)]"
            style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}
          >
            RANA
            <br />
            <span className="text-[var(--color-accent)]">DORJE</span>
            <br />
            TAMANG
          </h1>
        </div>

        {/* Typewriter role */}
        <div
          className="animate-fade-in flex items-center gap-3"
          style={{ animationDelay: "160ms" }}
        >
          <span
            className="text-[var(--color-accent)] text-[10px] tracking-[0.15em]"
            style={{ fontFamily: "var(--font-pixel-ui)" }}
          >
            //
          </span>
          <TypewriterRole />
        </div>

        {/* Bio */}
        <p
          className="animate-fade-in text-[var(--color-foreground-secondary)] leading-relaxed max-w-[460px]"
          style={{
            fontFamily: "var(--font-terminal)",
            fontSize: "18px",
            animationDelay: "240ms",
          }}
        >
          I craft fast, accessible, pixel-perfect web experiences.
          From cosmic backends to ember-hot frontends — I build things that stick.
        </p>

        {/* CTA Buttons */}
        <div
          className="animate-fade-in flex flex-wrap gap-3"
          style={{ animationDelay: "320ms" }}
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 text-[var(--color-accent-foreground)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] transition-all duration-150 hover:-translate-y-[2px] hover:shadow-[0_4px_20px_rgba(255,107,26,0.35)] active:scale-95"
            style={{
              fontFamily: "var(--font-pixel-ui)",
              fontSize: "10px",
              letterSpacing: "0.1em",
              clipPath: CLIP,
            }}
          >
            ▶ VIEW WORK
          </a>
          <a
            href="/cv.pdf"
            download
            className="inline-flex items-center gap-2 px-6 py-3 text-[var(--color-foreground-secondary)] border border-[var(--color-border-strong)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all duration-150 hover:-translate-y-[2px] hover:shadow-[4px_4px_0_var(--color-accent)]"
            style={{
              fontFamily: "var(--font-pixel-ui)",
              fontSize: "10px",
              letterSpacing: "0.1em",
            }}
          >
            ↓ DOWNLOAD CV
          </a>
        </div>

        {/* Tech chips — only here, not repeated elsewhere */}
        <div
          className="animate-fade-in flex flex-wrap gap-1.5 pt-2"
          style={{ animationDelay: "400ms" }}
        >
          {CHIPS.map((chip, i) => (
            <span
              key={chip}
              className="px-2.5 py-[5px] text-[8px] tracking-[0.1em] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-foreground-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all duration-150 cursor-default"
              style={{
                fontFamily: "var(--font-pixel-ui)",
                animationDelay: `${400 + i * 30}ms`,
              }}
            >
              {chip}
            </span>
          ))}
        </div>
      </div>

      {/* ── RIGHT COLUMN ── */}
      <div
        className="animate-fade-right flex flex-col items-center justify-center gap-6"
        style={{ animationDelay: "100ms" }}
      >
        {/* Avatar frame with pixel border */}
        <div className="relative">
          {/* Decorative corner brackets */}
          <span className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-[var(--color-accent)]" />
          <span className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-[var(--color-accent)]" />
          <span className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-[var(--color-accent)]" />
          <span className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-[var(--color-accent)]" />
          <PixelAvatar />
        </div>

        {/* Terminal-style stats row */}
        <div className="w-full max-w-xs border border-[var(--color-border)] bg-[var(--color-surface)]">
          {/* Terminal title bar */}
          <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[var(--color-border)] bg-[var(--color-elevated)]">
            <span className="w-2 h-2 rounded-full bg-[var(--color-danger)]" />
            <span className="w-2 h-2 rounded-full bg-yellow-500/60" />
            <span className="w-2 h-2 rounded-full bg-green-500/60" />
            <span
              className="ml-2 text-[8px] text-[var(--color-foreground-muted)] tracking-widest"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              rana@portfolio ~ $
            </span>
          </div>
          {/* Stats */}
          <div className="px-4 py-3 space-y-2">
            {[
              { label: "experience", val: "2+ years" },
              { label: "projects", val: "20+ shipped" },
              { label: "status", val: "available" },
            ].map(({ label, val }) => (
              <div key={label} className="flex items-center justify-between">
                <span
                  className="text-[9px] text-[var(--color-foreground-muted)] tracking-wider"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {label}
                </span>
                <span
                  className="text-[9px] text-[var(--color-accent)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {val}
                  {label === "status" && <span className="animate-blink ml-0.5">_</span>}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
