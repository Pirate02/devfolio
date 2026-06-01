import PixelAvatar from "../components/PixelAvatar";
import TypewriterRole from "../components/TypewriterRole";

const CLIP =
  "polygon(8px 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 8px)";

const CHIPS = [
  "REACT",
  "TYPESCRIPT",
  "TAILWIND",
  "PYTHON",
  "C++",
  "NEXTJS",
  "NODEJS",
  "MONGO-DB",
  "POSTGRESQL",
  "SUPABASE",
  "DOCKER",
  "LINUX",
  "GIT",
  "FIGMA",
  "VERCEL",
];

const Hero = () => {
  return (
    <section
      id="hero"
      className="section relative grid grid-cols-1 lg:grid-cols-5 gap-12 pt-32 px-6 overflow-hidden"
    >
      {/* Subtle grid background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-accent) 1px, transparent 1px), linear-gradient(90deg, var(--color-accent) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* ───────── LEFT (3 cols) ───────── */}
      <div className="lg:col-span-3 flex flex-col gap-6">
        {/* status */}
        <div
          className="inline-flex items-center gap-2 w-fit px-3 py-[6px]"
          style={{
            clipPath: CLIP,
            background: "rgba(255,107,26,0.07)",
            border: "1px solid rgba(255,107,26,0.25)",
          }}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--color-accent)]" />
          </span>
          <span
            className="text-[9px] tracking-[0.18em] text-accent font-pixel-ui"
          >
            SOFTWARE ENGINEER
          </span>
        </div>

        {/* heading */}
        <div>
          <p className="text-[9px] tracking-[0.2em] text-foreground-muted mb-2">
            &gt; HELLO, I'M
          </p>

          <h1 className="text-4xl font-pixel-ui md:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
            RANA
            <br />
            <span className="text-accent">DORJE</span>
            <br />
            TAMANG
          </h1>
        </div>

        {/* role */}
        <div className="flex items-center gap-3">
          <span
            className="text-accent text-[10px] font-pixel-ui"
          >
            //
          </span>
          <TypewriterRole />
        </div>

        {/* bio */}
        <p
          className="text-foreground-secondary leading-relaxed max-w-[600px] font-terminal text-[16px]"
        >
          I craft fast, accessible, pixel-perfect web experiences. From backend
          logic to frontend detail — I build systems that feel alive and
          intentional.
        </p>

        {/* chips */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {CHIPS.map((chip) => (
            <span
              key={chip}
              className="px-2.5 py-[5px] text-[8px] border border-border bg-surface text-foreground-muted hover:border-accent hover:text-accent transition-all cursor-default font-pixel-ui"
            >
              {chip}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="#projects"
            className="px-6 py-3 bg-accent text-accent-foreground hover:opacity-90 transition-all"
            style={{
              fontFamily: "var(--font-pixel-ui)",
              fontSize: "10px",
              letterSpacing: "0.1em",
              clipPath: CLIP,
            }}
          >
            VIEW WORK
          </a>

          <a
            href="/cv.pdf"
            download
            className="px-6 py-3 border border-border-strong hover:border-accent hover:text-accent transition-all"
            style={{
              fontFamily: "var(--font-pixel-ui)",
              fontSize: "10px",
              letterSpacing: "0.1em",
            }}
          >
            DOWNLOAD CV
          </a>
        </div>
      </div>

      {/* ───────── RIGHT (2 cols) ───────── */}
      <div className="lg:col-span-2 flex flex-col items-center justify-center gap-6">
        {/* avatar */}
        <div className="relative">
          <span className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-[var(--color-accent)]" />
          <span className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-[var(--color-accent)]" />
          <span className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-[var(--color-accent)]" />
          <span className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-[var(--color-accent)]" />

          <PixelAvatar />
        </div>

        {/* stats */}
        <div className="w-full max-w-xs border border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[var(--color-border)]">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            <span className="w-2 h-2 rounded-full bg-yellow-500/60" />
            <span className="w-2 h-2 rounded-full bg-green-500/60" />
            <span
              className="ml-2 text-[8px] text-foreground-muted font-mono"
            >
              rana@portfolio
            </span>
          </div>

          <div className="px-4 py-3 space-y-2">
            {[
              { label: "experience", val: "4+ years" },
              { label: "projects", val: "20+ shipped" },
              { label: "status", val: "available" },
            ].map((item) => (
              <div key={item.label} className="flex justify-between">
                <span
                  className="text-[9px] text-foreground font-mono"
                >
                  {item.label}
                </span>
                <span
                  className="text-[9px] text-accent font-mono"
                >
                  {item.val}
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
