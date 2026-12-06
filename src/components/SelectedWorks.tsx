import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { featured, films, site } from "../data/site";

const SPANS = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];
const ASPECTS = ["aspect-[4/3] md:aspect-[16/11]", "aspect-[4/3] md:aspect-[5/5.1]", "aspect-[4/3] md:aspect-[5/5.1]", "aspect-[4/3] md:aspect-[16/11]"];

export default function SelectedWorks() {
  const items = featured.map((s) => films.find((f) => f.slug === s)!);
  return (
    <section id="work" className="bg-bg py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Films · shot on camera"
          title="Hands in the"
          italic="mud"
          sub="Traditional filmmaking. Real locations, real crews, real weather. From a frozen lake to a crowded night taxi."
          action={{ label: "Vimeo", href: site.socials[1].href }}
        />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {items.map((f, i) => (
            <motion.div
              key={f.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: (i % 2) * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              className={SPANS[i]}
            >
              <Link
                to={`/work/${f.slug}`}
                className={`group relative block overflow-hidden rounded-3xl border border-stroke bg-surface ${ASPECTS[i]}`}
              >
                <img
                  src={f.cover}
                  alt={f.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="halftone absolute inset-0 opacity-20 mix-blend-multiply" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 transition-opacity duration-500 group-hover:opacity-0 md:p-6">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/70">
                    {f.year} · {f.kind}
                  </p>
                  <p className="mt-1 font-display text-2xl italic md:text-3xl">{f.title}</p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-bg/70 opacity-0 backdrop-blur-lg transition-opacity duration-500 group-hover:opacity-100">
                  <span className="relative rounded-full p-[2px]">
                    <span className="accent-gradient-animated absolute inset-0 rounded-full" />
                    <span className="relative block rounded-full bg-white px-5 py-2.5 text-sm text-black">
                      Watch — <span className="font-display italic">{f.title}</span>
                    </span>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
