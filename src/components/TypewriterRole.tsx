import { useEffect, useState } from "react";

const ROLES = [
  "FULL STACK DEV_",
  "UI CRAFTSMAN_",
  "PIXEL ARTIST_",
  "OPEN SOURCE ♥_",
];

export default function TypewriterRole() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting) {
      if (charIndex < current.length) {
        timeout = setTimeout(() => setCharIndex((c) => c + 1), 100);
      } else {
        timeout = setTimeout(() => setDeleting(true), 1600);
      }
    } else {
      if (charIndex > 0) {
        timeout = setTimeout(() => setCharIndex((c) => c - 1), 60);
      } else {
        setDeleting(false);
        setRoleIndex((r) => (r + 1) % ROLES.length);
      }
    }

    setText(current.slice(0, charIndex));
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex]);

  return (
    <div className="font-terminal text-[clamp(20px, 3vw, 332px)] text-foreground-secondary leading-[1.2]">
      <span>{text}</span>
      <span className="inline-block h-[22px] w-[10px] bg-accent align-middle ml-1 animate-blink" />
    </div>
  );
}
