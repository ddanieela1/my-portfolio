import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 60,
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
      id="about"
      ref={sectionRef}
      className="relative bg-[var(--bg)] py-32 px-6 md:px-12 border-t border-[var(--border)]"
    >
      <div className="max-w-5xl mx-auto grid gap-16 md:grid-cols-[auto_1fr]">
        <p className="about-reveal font-mono uppercase tracking-[0.35em] text-xs text-[var(--text)] md:[writing-mode:vertical-rl] md:rotate-180">
          / About Me
        </p>

        <div>
          <h2 className="about-reveal uppercase text-4xl md:text-5xl font-black text-[var(--text-h)] tracking-tight mb-8">
            A little about how I build.
          </h2>

          <p className="about-reveal text-lg text-[var(--text)] leading-relaxed max-w-2xl mb-6">
            I work across the stack, building responsive interfaces, backend systems, APIs, and scalable applications with technologies like React, TypeScript, Node.js, Python, and .NET.
            I'm driven by curiosity and love the process of taking a complex problem, breaking it down, and turning it into something clean, useful, and intuitive.
            I'm always exploring new technologies, experimenting with ideas, and asking myself: 
          </p>
          <p className="about-reveal uppercase text-2xl md:text-3xl font-black text-[var(--text-h)] tracking-tight mb-8">
           how can this be better?
          </p>
          <div className="about-reveal flex flex-wrap gap-3 font-mono text-xs uppercase tracking-wide">
            {["3+ yrs experience", "Full-stack", "UI/UX minded"].map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 border border-[var(--border)] text-[var(--text-h)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
