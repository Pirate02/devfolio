
import PixelAvatar from "../components/PixelAvatar";
import TypewriterRole from "../components/TypewriterRole";

const CHIPS = [
  "REACT",
  "TYPESCRIPT",
  "TAILWINDCSS",
  "PYTHON",
  "C++",
  "FIGMA",
  "MONGO-DB",
  "SUPABASE",
  "VERCEL",
  "DOCKER",
  "PSQL",
  "SQL",
  "LINUX",
  "GIT",
  "GITHUB",
  "NEXTJS",
  "NODEJS",
];

const Hero = () => {
  return (
    <section className="fle-1 grid grid-cols-1 lg:grid-cols-2 items-center gap-16 py-20 px-6 w-full mx-auto max-w-[1200px]">
      {/*Left column ho hai yo chai */}
      <div className="flex flex-col gap-6">
        <span
          className="inline-flex items-center gap-2.5 w-fit px-3 py-[5px] 
          text-[10px] tracking-[0.12em] text-accent font-pixel-ui bg-[rgba(255,107,26,0.07)]
            border border-[rgba(255,107,26,0.2)]
            animate-[fade-up.2s]"
          style={{
            clipPath:
              "polygon(6px 0%, calc(100% - 6px) 0%, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0% calc(100% - 6px), 0% 6px)",
          }}
        >
          ◆ SOFTWARE ENGINEER ◆
        </span>

        <h1
          className="text-[clamp(16px, 2.8vw, 28px)] 
        leading-[1.8] tracking-[0.02em] text-foreground animate-[fade-up.4s] font-pixel"
        >
          HELLO,
          <br />
          I'M
          <span className="text-accent"> RANA</span>
        </h1>

        <div className="animate-[fade-up.6s">
          <TypewriterRole />
        </div>

        <p className="font-terminal text-[19px] leading-[1.6] max-w-[480px] text-foreground-secondary animate-[fade-up.8s]">
          I craft fast, accessible, and pixel-perfect web experiences. From
          cosmic backends to ember-hot frontends — I build things that stick.
        </p>

        {/* Yo chai buttons ho hai */}
        <div className="flex flex-wrap gap-4 animate-[fade-up_1s]">
          {/*primary buttoon */}
          <button
            className="inline-flex items-center gap-2 px-6 py-3 text-[11px] font-bold tracking-[0.08em] bg-accent text-background transition-all duration-150

          font-pixel-ui hover:bg-accent-hover hover:-translate-x-[2px] hover:-translate-y-[2px]"
            style={{
              clipPath:
                "polygon(6px 0%, calc(100% - 6px) 0%, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0% calc(100% - 6px), 0% 6px)",
            }}
          >
            ▶ VIEW WORK
          </button>
          {/* secondary buttoon */}
          <button
            className="inline-flex items-center gap-2
              px-6 py-3
              text-[11px]
              tracking-[0.08em]
              border border-[var(--color-accent-border)]
              text-[var(--fg)]
              transition-all duration-150
              hover:border-accent
              hover:text-accent
              hover:-translate-x-[2px]
              hover:-translate-y-[2px]
              font-pixel-ui
              hover:shadow-[4px_4px_0_var(--color-accent)]"
          >
            DOWNLOAD CV
          </button>
        </div>
        {/*Yo chai chips */}
        <div className="flex flex-wrap gap-2 animate-[fade-up_1.1s]">
          {CHIPS.map((chip) => (
            <span key={chip} className="px-2.5 py-1 text-[9px] tracking-[0.06em] border border-border bg-surface text-foreground-secondary transition-all duration-150 

            hover:border-accent hover:text-accent font-pixel-ui">{chip}</span>
          ))}
        </div>
      </div>
      {/*Rgiht column ho hai yo chai */}
      <div className="flex flex-col gap-8 items-center animate-[fade-right_.5s]">
        <PixelAvatar />
      </div>
    </section>
  );
};

export default Hero;

