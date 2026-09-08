import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { href: "#about", label: "ABOUT ME" },
  { href: "#projects", label: "WORK" },
  { href: "#skills", label: "SKILLS" },
  { href: "#contact", label: "CONNECT" },
];

function RollLink({ href, children, className = "", onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group relative block overflow-hidden h-[1.2em] leading-[1.2em] ${className}`}
    >
      <span className="block transition-transform duration-400 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-y-full transition-transform duration-400 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-y-0"
      >
        {children}
      </span>
    </a>
  );
}

export default function Navbar() {
  const navRef = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(navRef.current, {
        y: -30,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        delay: 0.1,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <header
      ref={navRef}
      className="
        fixed
        top-0
        inset-x-0
        z-50
        bg-[var(--bg)]
        border-b
        border-[var(--border)]
      "
    >
      <nav className="max-w-[1600px] mx-auto px-6 md:px-10 h-24 flex items-center justify-between">
        <a href="#home" className="font-black uppercase text-lg leading-[0.95] tracking-tight text-[var(--text-h)]">
          <span className="block">Daniela</span>
          <span className="block">Villanueva</span>
        </a>

        <ul className="hidden md:flex items-center gap-10 font-mono text-sm tracking-wide text-[var(--text-h)]">
          {LINKS.map((link) => (
            <li key={link.href}>
              <RollLink href={link.href}>[&nbsp;{link.label}&nbsp;]</RollLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="
              hidden
              md:inline-flex
              items-center
              gap-2
              font-mono
              text-sm
              font-semibold
              tracking-wide
              uppercase
              text-[var(--text-h)]
              border-b-2
              border-[var(--text-h)]
              pb-1
              transition-transform
              hover:translate-x-0.5
              hover:-translate-y-0.5
            "
          >
            Contact Me
            <span aria-hidden="true">&#8599;</span>
          </a>

          <ThemeToggle />

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="md:hidden flex flex-col gap-1.5 p-2"
          >
            <span className={`block h-0.5 w-6 bg-[var(--text-h)] transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 bg-[var(--text-h)] transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-[var(--text-h)] transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      {open && (
        <ul className="md:hidden flex flex-col gap-1 px-6 pb-6 font-mono text-sm tracking-wide bg-[var(--bg)]">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-[var(--text-h)]"
              >
                [&nbsp;{link.label}&nbsp;]
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="block py-3 font-semibold text-[var(--text-h)]"
            >
              CONTACT ME &#8599;
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
