import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import BgVideo from "./BgVideo";
import GradientRing from "./GradientRing";
import { scrollToTarget } from "../lib/smooth";
import { site } from "../data/site";

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setRoleIndex((i) => (i + 1) % site.roles.length), 2000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".name-reveal", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.2, delay: 0.1 }).fromTo(
        ".blur-in",
        { opacity: 0, filter: "blur(10px)", y: 20 },
        { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, stagger: 0.1, delay: 0.3 },
        0
      );
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="top" ref={root} className="relative flex h-[100svh] min-h-[640px] items-center justify-center overflow-hidden">
      <BgVideo src={site.heroVideo} poster={site.heroPoster} />
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0.45) 0%, transparent 65%)" }} />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <p className="blur-in mb-8 text-xs uppercase tracking-[0.3em] text-muted opacity-0">Film director · Kaltfilm</p>
        <h1 className="name-reveal mb-6 font-display text-6xl italic leading-[0.9] tracking-tight text-text-primary opacity-0 md:text-8xl lg:text-9xl">
          {site.name}
        </h1>
        <p className="blur-in mb-4 text-base text-text-primary/80 opacity-0 md:text-lg">
          A{/^[aeiou]/i.test(site.roles[roleIndex]) ? "n" : ""}{" "}
          <span key={roleIndex} className="inline-block animate-role-fade-in font-display italic text-text-primary">
            {site.roles[roleIndex]}
          </span>{" "}
          telling stories of memory and conscience.
        </p>
        <p className="blur-in mb-12 max-w-md text-sm text-muted opacity-0 md:text-base">
          Short films, documentaries and a first feature in development, blending social impact with aesthetic depth.
        </p>
        <div className="blur-in inline-flex gap-4 opacity-0">
          <button
            onClick={() => scrollToTarget("#work")}
            className="group relative rounded-full text-sm transition-transform duration-300 hover:scale-105"
          >
            <GradientRing />
            <span className="relative block rounded-full bg-text-primary px-7 py-3.5 text-bg transition-colors duration-300 group-hover:bg-bg group-hover:text-text-primary">
              See films
            </span>
          </button>
          <button
            onClick={() => scrollToTarget("#contact")}
            className="group relative rounded-full text-sm transition-transform duration-300 hover:scale-105"
          >
            <GradientRing />
            <span className="relative block rounded-full border-2 border-stroke bg-bg px-7 py-3.5 text-text-primary transition-colors duration-300 group-hover:border-transparent">
              Reach out...
            </span>
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3">
        <span className="text-xs uppercase tracking-[0.2em] text-muted">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-stroke">
          <span className="absolute left-0 top-0 h-1/2 w-full animate-scroll-down bg-text-primary/80" />
        </span>
      </div>
    </section>
  );
}
