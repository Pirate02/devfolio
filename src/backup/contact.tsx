 import { useEffect, useRef, useState } from "react";
 import { Mail, Copy, Check, ExternalLink } from "lucide-react";

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const WhatsappIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const socials = [
  {
    label: "GitHub",
    handle: "@pirate02",
    href: "https://github.com/pirate02",
    icon: <GithubIcon />,
  },
  {
    label: "Instagram",
    handle: "@comradechtan",
    href: "https://instagram.com/comradechtan",
    icon: <InstagramIcon />,
  },
  {
    label: "WhatsApp",
    handle: "+977 9837465582",
    href: "https://wa.me/9779837465582",
    icon: <WhatsappIcon />,
  },
];

const EMAIL = "ranadorjetamang@email.com"; // ← replace with your real email

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll<HTMLElement>(".reveal").forEach((el, i) => {
            setTimeout(() => {
              el.style.opacity = "1";
              el.style.transform = "translateY(0)";
            }, i * 100);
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
    <section id="contact" ref={sectionRef} className="relative py-32 px-6 overflow-hidden">

      {/* Ember glow — center */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] -z-10"
        style={{ background: "radial-gradient(ellipse at center, rgba(255,107,26,0.06) 0%, transparent 70%)" }}
      />

      <div className="section">

        {/* Header */}
        <div className="reveal mb-3 flex items-center gap-2" style={revealStyle}>
          <span className="section-label" style={{ fontFamily: "var(--font-pixel-ui)" }}>
            Contact
          </span>
        </div>

        <div className="reveal mb-2" style={revealStyle}>
          <h2
            className="text-4xl md:text-5xl text-[var(--color-foreground)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Let's build something
            <br />
            <span className="text-[var(--color-accent)]">remarkable.</span>
          </h2>
        </div>

        <div className="reveal mb-8" style={revealStyle}>
          <span className="accent-line" />
        </div>

        <p
          className="reveal text-[var(--color-foreground-secondary)] text-base max-w-lg leading-relaxed mb-14"
          style={{ ...revealStyle, fontFamily: "var(--font-body)" }}
        >
          Whether it's a project, a collaboration, or just a conversation —
          my inbox is always open. I'll get back to you fast.
        </p>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* Left — email CTA */}
          <div className="reveal space-y-4" style={revealStyle}>
            <p
              className="text-[0.6rem] tracking-[0.2em] uppercase text-[var(--color-foreground-muted)] mb-3"
              style={{ fontFamily: "var(--font-pixel-ui)" }}
            >
              &gt; Send a message
            </p>

            {/* Email display card */}
            <div className="card flex items-center justify-between gap-4 group hover:border-[var(--color-accent-border)] transition-colors duration-300">
              <div className="flex items-center gap-3 min-w-0">
                <Mail size={16} className="text-[var(--color-accent)] shrink-0" />
                <span
                  className="text-[var(--color-foreground-secondary)] text-sm truncate"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {EMAIL}
                </span>
              </div>
              <button
                onClick={handleCopy}
                className="shrink-0 p-2 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] text-[var(--color-foreground-muted)] transition-all duration-200 cursor-pointer"
                title="Copy email"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </div>

            {copied && (
              <p
                className="text-[var(--color-accent)] text-xs"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                ✓ Copied to clipboard
              </p>
            )}

            {/* CTA button */}
            <a
              href={`mailto:${EMAIL}`}
              className="btn-primary mt-2 w-full justify-center"
              style={{ fontFamily: "var(--font-pixel-ui)", fontSize: "0.6rem" }}
            >
              <Mail size={13} />
              Send Email
            </a>
          </div>

          {/* Right — social links */}
          <div className="reveal space-y-4" style={{ ...revealStyle, transitionDelay: "80ms" }}>
            <p
              className="text-[0.6rem] tracking-[0.2em] uppercase text-[var(--color-foreground-muted)] mb-3"
              style={{ fontFamily: "var(--font-pixel-ui)" }}
            >
              &gt; Find me on
            </p>

            {socials.map(({ label, handle, href, icon }, i) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-hover flex items-center justify-between group"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-[var(--color-foreground-muted)] group-hover:text-[var(--color-accent)] transition-colors duration-200">
                    {icon}
                  </span>
                  <div>
                    <div
                      className="text-[0.58rem] tracking-[0.15em] uppercase text-[var(--color-foreground-muted)] mb-0.5"
                      style={{ fontFamily: "var(--font-pixel-ui)" }}
                    >
                      {label}
                    </div>
                    <div
                      className="text-sm text-[var(--color-foreground-secondary)] group-hover:text-[var(--color-foreground)] transition-colors duration-200"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {handle}
                    </div>
                  </div>
                </div>
                <ExternalLink
                  size={13}
                  className="text-[var(--color-foreground-muted)] group-hover:text-[var(--color-accent)] transition-colors duration-200 opacity-0 group-hover:opacity-100"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Footer sig */}
        <div
          className="reveal mt-20 pt-8 border-t border-[var(--color-border)] flex items-center justify-between"
          style={revealStyle}
        >
          <p
            className="text-[var(--color-foreground-muted)] text-[0.6rem] tracking-widest uppercase"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Rana Dorje Tamang · Software Engineer · Nepal
          </p>
          <p
            className="text-[var(--color-foreground-muted)] text-[0.6rem]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
