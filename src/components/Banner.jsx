import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Banner() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        y: 90,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power4.out",
      });

      gsap.from(".hero-image", {
        clipPath: "inset(100% 0% 0% 0%)",
        duration: 1.1,
        delay: 0.35,
        ease: "power4.out",
      });

      gsap.from(".hero-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.9,
        stagger: 0.08,
        ease: "power3.out",
      });

      gsap.to(".status-dot", {
        opacity: 0.25,
        duration: 0.9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative bg-[var(--bg)] pt-32 md:pt-40 pb-16 px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto">
        {/* status line */}
        <div className="hero-reveal flex items-center justify-between gap-2 font-mono text-xs md:text-sm tracking-[0.2em] uppercase text-[var(--text)] mb-6 md:mb-10">
          <span className="flex items-center gap-2">
            <span className="status-dot inline-block w-2 h-2 rounded-full bg-emerald-500" />
            Available for work
          </span>
          <span className="hidden lg:inline tracking-[0.35em]">Open to remote work</span>
        </div>

        {/* Headline + portrait, side by side, no overlap */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-16">
          <h1
            className="
              hero-heading
              flex-1
              min-w-0
              uppercase
              font-black
              text-[var(--text-h)]
              leading-[0.85]
              tracking-tight
              text-5xl
              sm:text-6xl
              md:text-7xl
              lg:text-8xl
              xl:text-9xl
            "
          >
            <span className="block hero-line">Software</span>
            <span className="block hero-line">Engineer</span>
          </h1>

          <div
            className="
              hero-image
              shrink-0
              w-full
              max-w-[220px]
              sm:max-w-[260px]
              lg:w-64
              xl:w-72
              aspect-[3/4]
              mx-auto
              lg:mx-0
              bg-neutral-300
              grayscale
              shadow-[0_20px_60px_rgba(0,0,0,0.15)]
              overflow-hidden
              relative
            "
          >
            <div className="absolute inset-0 flex items-center justify-center text-neutral-500 font-mono text-xs uppercase tracking-widest">
              Photo
            </div>
          </div>
        </div>

        {/* specialties + intro */}
        <div className="hero-reveal grid gap-8 md:grid-cols-[1fr_2fr] mt-14 md:mt-20 pt-8 border-t border-[var(--border)]">
          <ul className="font-mono text-sm md:text-base font-medium text-[var(--text-h)] space-y-1">
            <li>/ Frontend Development</li>
            <li>/ UI &amp; UX Design</li>
            <li>/ Backend &amp; Cloud</li>
          </ul>

          <div>
            <p className="text-lg md:text-xl leading-relaxed text-[var(--text)] max-w-2xl">
              I'm a software engineer who designs and builds fast, accessible
              products — turning ideas into interfaces people actually enjoy
              using, end to end, from React front ends to Node and cloud
              back ends.
            </p>

            <div className="flex flex-wrap gap-8 mt-8 font-mono text-sm uppercase tracking-wide">
              <a
                href="#projects"
                className="border-b-2 border-[var(--text-h)] pb-1 text-[var(--text-h)] font-semibold transition-transform hover:translate-x-0.5"
              >
                View Work &#8599;
              </a>
              <a
                href="#contact"
                className="border-b-2 border-transparent pb-1 text-[var(--text)] hover:border-[var(--text-h)] hover:text-[var(--text-h)] transition-colors"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
