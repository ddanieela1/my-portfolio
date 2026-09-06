import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SKILLS = [
  "React", "TypeScript", "JavaScript", "Node.js",
  "Tailwind CSS", ".NET", "REST APIs", "Git", "Cloud", "C#" ,"SQL","Backend"
];

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skill-pill", {
        y: 30,
        opacity: 0,
        scale: 0.9,
        duration: 0.6,
        stagger: 0.06,
        ease: "back.out(1.7)",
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
      id="skills"
      ref={sectionRef}
      className="relative bg-[var(--bg)] py-32 px-6 md:px-12 border-t border-[var(--border)]"
    >
      <div className="max-w-5xl mx-auto text-center">
        <p className="font-mono uppercase tracking-[0.35em] text-xs text-[var(--text)] mb-4">
          / Toolkit
        </p>
        <h2 className="uppercase text-4xl md:text-5xl font-black text-[var(--text-h)] tracking-tight mb-16">
          Skills
        </h2>

        <div className="flex flex-wrap justify-center gap-4 font-mono text-sm uppercase tracking-wide">
          {SKILLS.map((skill) => (
            <span
              key={skill}
              className="skill-pill px-6 py-3 border border-[var(--border)] text-[var(--text-h)] hover:bg-[var(--text-h)] hover:text-[var(--bg)] transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
