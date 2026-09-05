import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    title: "E-commerce Platform",
    description: "A scalable full-stack e-commerce application featuring reusable React components, REST APIs, secure third-party payment integration, database management, automated testing, and CI/CD workflows.",
    link:"https://github.com/ddanieela1/ecommerce-app",
    image: "/Screenshot 2026-09-04 183305.png",
    tags: ["React", "TypeScript", "Node.js", "PostgreSQL","MongoDB"],
  },
  {
    title: "Voluntiers",
    description: "A scalable MERN application built to streamline volunteer and organization management through reusable frontend components, optimized APIs, and NoSQL data modeling.",
    link: "https://github.com/ddanieela1/voluntiers",
    image: "/volunteer.png",
    tags: ["API Architecture", "MongoDB", "Scalable CRUD Systems","Component-Based Development"],
  },
  {
    title: "Robot Invasion Game",
    description: "An interactive browser-based game built with JavaScript, HTML, and CSS, featuring dynamic UI interactions and custom game logic.",
    link: "https://github.com/ddanieela1/Robot-Invasion-Game",
    image: "/game.png",
    tags: ["JavaScript", "Interactive UI", "Application Logic","Dynamic User Experiences"],
  },
  {
    title: "Social App",
    description: "A backend media platform built with Python and Django, focused on secure user data management, media storage workflows, and efficient PostgreSQL database design.",
    link: "https://github.com/ddanieela1/kiweee",
    image: "/photo.png",
    tags: ["Python", "PostgreSQL", "Django", "Data Modeling", "Backend Architecture","Secure Data Handling"],
  },
  {
    title: "Journaling App",
    description: "A multi-user journaling application powered by Node.js and Express, featuring RESTful APIs, structured database design, third-party integrations, and secure CRUD operations.",
    link: "https://github.com/ddanieela1/f-web-app",
    image: "/journal.png",
    tags: ["Node.js", "Express","RESTful APIs", "Database Design", "API Integration", "Backend Development"],
  },
  {
    title: " Old Portfolio Website",
    description: "My previous portfolio built with resposinve design and reusable UI components.",
    link: "https://glittery-quokka-9d3d71.netlify.app/",
    image: "/portfolio.png",
    tags: ["JavaScript","React", "HTML", "CSS","Vite"],
  }
];

function ProjectCard({ project }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    const xTo = gsap.quickTo(el, "rotationY", { duration: 0.4, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "rotationX", { duration: 0.4, ease: "power3.out" });

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      xTo(px * 12);
      yTo(py * -12);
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
    <div
      ref={cardRef}
      className="project-card [perspective:1000px] [transform-style:preserve-3d] bg-[var(--bg)] border border-[var(--border)] p-8 hover:border-[var(--text-h)] transition-colors duration-300"
    >     <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-[var(--text-h)] hover:underline">
      <div className="h-40 bg-neutral-300 mb-6 flex items-center justify-center text-neutral-600 font-mono text-xs uppercase tracking-widest">
          <img src={project.image} alt={project.title} className="h-full object-contain" />
      </div>
         </a>
      <h3 className="text-xl font-bold uppercase text-[var(--text-h)] mb-2">{project.title}</h3>
      <p className="text-[var(--text)] leading-relaxed mb-5">{project.description}</p>
      <div className="flex flex-wrap gap-2 font-mono text-xs uppercase tracking-wide">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 border border-[var(--border)] text-[var(--text-h)]"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".project-card", {
        y: 60,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative bg-[var(--code-bg)] py-32 px-6 md:px-12 border-t border-[var(--border)]"
    >
      <div className="max-w-6xl mx-auto">
        <p className="font-mono uppercase tracking-[0.35em] text-xs text-[var(--text)] mb-4">
          / Selected Work
        </p>
        <h2 className="uppercase text-4xl md:text-5xl font-black text-[var(--text-h)] tracking-tight mb-16">
          Projects
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
