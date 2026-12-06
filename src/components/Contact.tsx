import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import BgVideo from "./BgVideo";
import GradientRing from "./GradientRing";
import { site } from "../data/site";

export default function Contact() {
  const marquee = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const tw = gsap.to(marquee.current, { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
    return () => {
      tw.kill();
    };
  }, []);

  const text = Array(10).fill("STORIES WORTH REMEMBERING • ").join("");

  return (
    <footer id="contact" className="relative overflow-hidden bg-bg pb-8 pt-16 md:pb-12 md:pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <BgVideo src={site.heroVideo} poster={site.heroPoster} className="scale-y-[-1]" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute left-0 right-0 top-0 h-40 bg-gradient-to-b from-bg to-transparent" />
      </div>

      <div className="relative z-10">
        <div className="overflow-hidden py-6">
          <div ref={marquee} className="flex w-max whitespace-nowrap font-display text-6xl italic text-text-primary/90 md:text-8xl">
            <span>{text}</span>
            <span>{text}</span>
          </div>
        </div>

        <div className="mx-auto flex max-w-[1200px] flex-col items-center px-6 py-16 text-center md:py-24">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted">Let’s talk</p>
          <h2 className="mb-6 max-w-3xl text-4xl font-light tracking-tight md:text-6xl">
            A project on your <span className="font-display italic">mind?</span>
          </h2>
          <p className="mb-10 max-w-md text-sm text-muted md:text-base">
            Or a new way of looking at something? If it gets your heart racing, I’d love to hear about it.
          </p>
          <a href={`mailto:${site.email}`} className="group relative inline-flex rounded-full text-sm transition-transform duration-300 hover:scale-105 md:text-base">
            <GradientRing />
            <span className="relative flex items-center gap-2 rounded-full border-2 border-stroke bg-bg px-8 py-4 transition-colors group-hover:border-transparent">
              {site.email} <span aria-hidden>↗</span>
            </span>
          </a>
        </div>

        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 border-t border-white/10 px-6 pt-8 md:flex-row md:px-10 lg:px-16">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-text-primary">
                {s.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3 text-sm text-muted">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>
            Available for projects
          </div>
          <p className="text-xs text-muted">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
