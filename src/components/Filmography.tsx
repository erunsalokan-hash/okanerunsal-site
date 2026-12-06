import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { featured, films } from "../data/site";

export default function Filmography() {
  const list = films.filter((f) => !f.ai && !featured.includes(f.slug)).sort((a, b) => Number(b.year) - Number(a.year));
  return (
    <section className="bg-bg pb-16 pt-8 md:pb-24 md:pt-10">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <SectionHeader eyebrow="Also on camera" title="More" italic="films" sub="Short films and documentaries, newest first." />
        <div className="flex flex-col gap-4">
          {list.map((f, i) => (
            <motion.div
              key={f.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.04, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <Link
                to={`/work/${f.slug}`}
                className="group flex items-center gap-4 rounded-[40px] border border-stroke bg-surface/30 p-3 transition-colors duration-300 hover:bg-surface sm:gap-6 sm:rounded-full sm:p-4"
              >
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full sm:h-20 sm:w-28">
                  <img src={f.cover} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-base sm:text-xl">
                    <span className="font-display italic">{f.title}</span>
                  </p>
                  <p className="mt-1 text-xs text-muted sm:text-sm">
                    {f.kind}
                    {f.duration ? ` · ${f.duration}` : ""}
                  </p>
                </div>
                <span className="hidden text-sm tabular-nums text-muted sm:block">{f.year}</span>
                <span className="mr-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stroke text-muted transition-all duration-300 group-hover:border-transparent group-hover:bg-text-primary group-hover:text-bg">
                  ↗
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
