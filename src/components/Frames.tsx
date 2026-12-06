import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import GradientRing from "./GradientRing";
import { frames, site } from "../data/site";
import { setScrollLocked } from "../lib/smooth";

gsap.registerPlugin(ScrollTrigger);
const ROT = [-4, 3, -2, 5, -3, 2];

export default function Frames() {
  const section = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const colL = useRef<HTMLDivElement>(null);
  const colR = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section.current,
        start: "top top",
        end: "bottom bottom",
        pin: content.current,
        pinSpacing: false,
      });
      gsap.fromTo(colL.current, { y: "10vh" }, { y: "-40vh", ease: "none", scrollTrigger: { trigger: section.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(colR.current, { y: "40vh" }, { y: "-80vh", ease: "none", scrollTrigger: { trigger: section.current, start: "top bottom", end: "bottom top", scrub: true } });
    }, section);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    setScrollLocked(open !== null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const left = frames.filter((_, i) => i % 2 === 0);
  const right = frames.filter((_, i) => i % 2 === 1);

  const Card = ({ i }: { i: number }) => (
    <button
      onClick={() => setOpen(i)}
      className="group relative block aspect-square w-full max-w-[320px] overflow-hidden rounded-3xl border border-stroke bg-surface shadow-2xl shadow-black/50 transition-transform duration-500 hover:!rotate-0 hover:scale-105"
      style={{ transform: `rotate(${ROT[i]}deg)` }}
    >
      <img src={frames[i].src} alt={frames[i].caption} loading="lazy" className="h-full w-full object-cover" />
      <div className="halftone absolute inset-0 opacity-20 mix-blend-multiply" />
    </button>
  );

  return (
    <section ref={section} className="relative min-h-[300vh] bg-bg">
      <div ref={content} className="relative z-10 flex h-screen flex-col items-center justify-center px-6 text-center">
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-8 bg-stroke" />
          <span className="text-xs uppercase tracking-[0.3em] text-muted">Frames</span>
          <span className="h-px w-8 bg-stroke" />
        </div>
        <h2 className="text-5xl font-light tracking-tight md:text-7xl lg:text-8xl">
          Through the <span className="font-display italic">lens</span>
        </h2>
        <p className="mt-6 max-w-md text-sm text-muted md:text-base">Stills and locations from the films. Lake Donar, the border, Kemeraltı.</p>
        <a href={site.socials[0].href} target="_blank" rel="noreferrer" className="group relative mt-8 inline-flex rounded-full text-sm">
          <GradientRing />
          <span className="relative flex items-center gap-2 rounded-full border border-stroke bg-bg px-5 py-2.5 transition-colors group-hover:border-transparent">
            Instagram <span aria-hidden>↗</span>
          </span>
        </a>
      </div>

      <div className="pointer-events-none absolute inset-0 z-20">
        <div className="mx-auto grid h-full max-w-[1400px] grid-cols-2 gap-12 px-6 pt-[60vh] md:gap-40 md:px-10">
          <div ref={colL} className="pointer-events-auto flex flex-col items-start gap-[40vh]">
            {left.map((_, k) => <Card key={k} i={k * 2} />)}
          </div>
          <div ref={colR} className="pointer-events-auto flex flex-col items-end gap-[40vh]">
            {right.map((_, k) => <Card key={k} i={k * 2 + 1} />)}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[100] flex cursor-zoom-out flex-col items-center justify-center bg-black/90 p-6 backdrop-blur-md"
          >
            <motion.img
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              src={frames[open].src}
              alt={frames[open].caption}
              className="max-h-[80vh] max-w-full rounded-2xl object-contain"
            />
            <p className="mt-4 font-display text-lg italic text-text-primary/80">{frames[open].caption}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
