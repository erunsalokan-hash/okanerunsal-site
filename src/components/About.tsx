import { motion } from "framer-motion";
import { site } from "../data/site";

export default function About() {
  return (
    <section id="about" className="bg-bg py-16 md:py-24">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-6 md:grid-cols-12 md:gap-16 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.1, ease: [0.25, 0.1, 0.25, 1] }}
          className="md:col-span-5"
        >
          <div className="relative overflow-hidden rounded-3xl border border-stroke bg-surface">
            <img src={site.portrait} alt={site.name} loading="lazy" className="aspect-[4/5] w-full object-cover grayscale transition duration-700 hover:grayscale-0" />
            <div className="halftone absolute inset-0 opacity-10 mix-blend-multiply" />
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          className="md:col-span-7"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-stroke" />
            <span className="text-xs uppercase tracking-[0.3em] text-muted">About</span>
          </div>
          <h2 className="mb-8 text-4xl font-light tracking-tight md:text-5xl lg:text-6xl">
            Memory, conscience, <span className="font-display italic">amnesia</span>
          </h2>
          <div className="space-y-5 text-sm leading-relaxed text-muted md:text-base">
            {site.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
