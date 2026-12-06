import { motion } from "framer-motion";
import { stats } from "../data/site";

export default function Stats() {
  return (
    <section className="bg-bg py-16 md:py-24">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-6 sm:grid-cols-3 md:px-10 lg:px-16">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            className="border-t border-stroke pt-6 text-center sm:text-left"
          >
            <p className="font-display text-7xl md:text-8xl">{s.value}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.3em] text-muted">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
