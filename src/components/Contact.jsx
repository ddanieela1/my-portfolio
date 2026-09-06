import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function MagneticButton({ href, children }) {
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
    <a
      ref={btnRef}
      href={href}
      className="inline-block px-10 py-5 rounded-full bg-white text-black font-mono uppercase tracking-wide text-lg hover:bg-neutral-200 transition-colors"
    >
      {children}
    </a>
  );
}

export default function Contact() {
  const sectionRef = useRef(null);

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
          <MagneticButton href="mailto:hello@example.com">
            Say Hello
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
