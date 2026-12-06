import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { films } from "../data/site";

const STEPS = ["Script", "3D previz in Blender", "Approved first frames", "Generation", "Edit & mix"];

export default function AiWorks() {
  const items = films.filter((f) => f.ai);
  return (
    <section id="ai" className="relative overflow-hidden bg-bg py-20 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full opacity-[0.12] blur-3xl accent-gradient"
      />
      <div className="relative mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-12 flex flex-col items-center text-center md:mb-16"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-stroke" />
            <span className="text-xs uppercase tracking-[0.3em] text-muted">AI films · no camera</span>
            <span className="h-px w-8 bg-stroke" />
          </div>
          <h2 className="text-5xl font-light tracking-tight md:text-7xl">
            Same director, <span className="font-display italic">no camera</span>
          </h2>
          <p className="mt-6 max-w-lg text-sm text-muted md:text-base">
            No set, no crew, no lens. The same eye for blocking, framing and timing, built shot by shot like a real production.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {STEPS.map((s, i) => (
              <span key={s} className="flex items-center gap-2">
                <span className="rounded-full border border-stroke bg-surface/50 px-3 py-1.5 text-xs text-text-primary/80">{s}</span>
                {i < STEPS.length - 1 && <span className="text-muted">→</span>}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((f, i) => (
            <motion.div
              key={f.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <Link to={`/work/${f.slug}`} className="group relative block rounded-3xl p-px">
                <span className="accent-gradient-animated absolute inset-0 rounded-3xl opacity-40 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative overflow-hidden rounded-3xl bg-surface">
                  <div className="relative aspect-video overflow-hidden">
                    <img src={f.cover} alt={f.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="halftone absolute inset-0 opacity-20 mix-blend-multiply" />
                    <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-white/80 backdrop-blur-md">
                      {f.duration}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="font-display text-3xl italic">{f.title}</p>
                      <span className="text-sm text-muted">{f.year}</span>
                    </div>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{f.logline}</p>
                    <p className="mt-5 text-sm text-text-primary/80 transition-colors group-hover:text-text-primary">Watch ↗</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
