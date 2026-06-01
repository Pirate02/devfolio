import { useEffect, useState } from "react";

const SOCIAL_LINKS = ["GITHUB", "LINKEDIN", "TWITTER", "EMAIL"];

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    function update() {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, "0");
      const m = String(now.getMinutes()).padStart(2, "0");
      const s = String(now.getSeconds()).padStart(2, "0");

      setTime(`${h}:${m}:${s}`);
    }

    update();

    const id = setInterval(update, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <footer
      className="
        flex flex-wrap items-center justify-between gap-4
        px-12 py-4
        border-t border-[rgba(46,46,46,0.5)]
        bg-[rgba(10,10,10,0.7)]
        backdrop-blur-[12px]
      "
    >
      {/* Left */}
      <div
        className="text-base text-foreground-muted font-terminal"
      >
        &gt; <span className="text-accent">portfolio</span>.exe —{" "}
        <span className="text-accent">v2.0.1</span>
      </div>

      {/* Center */}
      <div className="flex gap-4">
        {SOCIAL_LINKS.map((link) => (
          <a
            key={link}
            href="#"
            className="
              text-[9px]
              tracking-[0.08em]
              text-foreground-muted
              no-underline
              transition-colors duration-150
              hover:text-accent
              font-pixel-ui
            "
          >
            {link}
          </a>
        ))}
      </div>

      {/* Right */}
      <div
        className="text-sm text-foreground-muted font-terminal"
      >
        LAT 27.7°N · LON 85.3°E · {time}
      </div>
    </footer>
  );
}
