import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EMAIL = "vdaniela.gv@gmail.com";

function MagneticButton({ onClick, children }) {
  const btnRef = useRef(null);

  useEffect(() => {
    const el = btnRef.current;
    const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      xTo((e.clientX - rect.left - rect.width / 2) * 0.35);
      yTo((e.clientY - rect.top - rect.height / 2) * 0.35);
    };
    const handleLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <button
      type="button"
      ref={btnRef}
      onClick={onClick}
      className="inline-block px-10 py-5 rounded-full bg-white text-black font-mono uppercase tracking-wide text-lg hover:bg-neutral-200 transition-colors"
    >
      {children}
    </button>
  );
}

function EmailPopover({ email, open, onClose }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setCopied(false);
  }, [open]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 transition-opacity duration-300 ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
      onClick={onClose}
      aria-hidden={!open}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Contact email"
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-sm rounded-2xl bg-white px-8 py-10 text-center text-black transition-all duration-300 ${
          open ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-500 mb-4">
          Email me at
        </p>
        <p className="font-mono text-lg font-semibold mb-8 break-all">{email}</p>

        <button
          type="button"
          onClick={handleCopy}
          className="px-5 py-3 rounded-full bg-black text-white font-mono uppercase text-sm tracking-wide hover:bg-neutral-800 transition-colors"
        >
          {copied ? "Copied!" : "Copy Email"}
        </button>
      </div>
    </div>
  );
}

export default function Contact() {
  const sectionRef = useRef(null);
  const [popupOpen, setPopupOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-reveal", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-[#0a0a0a] py-32 px-6 md:px-12 text-center"
    >
      <div className="max-w-2xl mx-auto">
        <p className="contact-reveal font-mono uppercase tracking-[0.35em] text-xs text-neutral-400 mb-4">
          / Get In Touch
        </p>
        <h2 className="contact-reveal uppercase text-4xl md:text-5xl font-black text-white tracking-tight mb-8">
          Let's build something together.
        </h2>
        <p className="contact-reveal text-lg text-neutral-400 leading-relaxed mb-12">
          I'm always open to discussing new projects or opportunities.
          Reach out and let's talk.
        </p>

        <div className="contact-reveal">
          <MagneticButton onClick={() => setPopupOpen(true)}>
            Say Hello
          </MagneticButton>
        </div>
      </div>

      <EmailPopover email={EMAIL} open={popupOpen} onClose={() => setPopupOpen(false)} />
    </section>
  );
}
