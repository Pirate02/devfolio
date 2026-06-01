import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "#", label: "HOME" },
  { href: "#about", label: "ABOUT" },
  { href: "#projects", label: "WORKS" },
  { href: "#contact", label: "CONTACT" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 w-full z-50">
      <nav className="flex items-center px-12 py-6 justify-between border-b border-zinc-800/50 bg-black/70 backdrop-blur-xl ">
        <Link
          to="/"
          className="text-[11px] text-foreground font-pixel tracking-[0.05em] "
        >
          <span>RANA</span>
          <span className="text-accent">.</span>
          <span>EXE</span>
        </Link>

        {/*this is desktop navbar */}

        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link, i) => (
            <a
              href={link.href}
              key={i}
              className="nav-link relative text-xs tracking-[0.08em] font-pixel-ui transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-2 text-[11px] text-foreground-secondary font-pixel-ui">
          <div className="flex h-[7px] w-[7px] bg-green-500 animate-pulse"></div>
          <span>AVAILABLE FOR HIRE</span>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="md:hidden p-2 text-foreground"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {/*'this is mobile nav '*/}
      {isMenuOpen && (
        <div className="md:hidden absolute left-0 right-0 top-full bg-black/90 backdrop-blur-xl border-b border-zinc-800/50 ">
          <div className="container  animate-fade-in relative flex flex-col gap-12 items-center py-8 ">
            {navLinks.map((link, i) => (
              <a
                href={link.href}
                key={i}
                className="nav-link relative text-md tracking-[0.08em] font-pixel-ui transition-colors duration-150"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}

            <button
              type="button"
              className=" text-foreground btn-primary w-full flex justify-center mx-12"
              onClick={() => setIsMenuOpen(false)}
            >
              HIRE
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
