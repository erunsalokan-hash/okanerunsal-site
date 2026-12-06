import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { films } from "../data/site";
import Contact from "../components/Contact";
import GradientRing from "../components/GradientRing";
import Laurel from "../components/Laurel";
import { setScrollLocked } from "../lib/smooth";

const ease = [0.25, 0.1, 0.25, 1] as const;
const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.9, ease },
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="h-px w-8 bg-stroke" />
      <span className="text-xs uppercase tracking-[0.3em] text-muted">{children}</span>
    </div>
  );
}

export default function FilmPage() {
  const { slug } = useParams();
  const idx = films.findIndex((f) => f.slug === slug);
  const film = films[idx];
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    setScrollLocked(open !== null);
    const onKey = (e: KeyboardEvent) => {
      if (open === null || !film?.gallery) return;
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((open + 1) % film.gallery.length);
      if (e.key === "ArrowLeft") setOpen((open - 1 + film.gallery.length) % film.gallery.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, film]);

  if (!film)
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-6">
        <p className="font-display text-5xl italic">Film not found</p>
        <Link to="/" className="text-muted hover:text-text-primary">← Back home</Link>
      </main>
    );

  const prev = films[(idx - 1 + films.length) % films.length];
  const next = films[(idx + 1) % films.length];
  const festivalLaurels = film.laurels?.flatMap((g) => g.items.map((name) => ({ label: g.label, name }))) ?? [];
  const vertical = film.videoAspect === "9/16";

  const details: [string, string][] = [
    ["Year", film.year],
    ["Format", film.kind],
    ...(film.duration ? ([["Runtime", film.duration]] as [string, string][]) : []),
    ...film.credits,
  ];

  return (
    <main>
      {/* Kapak */}
      <section className="relative flex h-[75vh] min-h-[520px] items-end overflow-hidden">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease }}
          src={film.cover}
          alt={film.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-bg to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pb-14 md:px-10 lg:px-16">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-text-primary/70">
            {film.year} · {film.kind}
            {film.duration ? ` · ${film.duration}` : ""}
          </p>
          <h1 className="font-display text-5xl italic leading-[0.95] md:text-7xl lg:text-8xl">{film.title}</h1>
        </div>
      </section>

      {/* Destek ve programlar */}
      {film.support && (
        <motion.section {...reveal} className="mx-auto max-w-[1200px] px-6 pt-6 md:px-10 lg:px-16">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-y border-stroke py-8 md:gap-x-12">
            {film.support.map((s) => (
              <Laurel key={s.name} size="lg" {...s} />
            ))}
          </div>
        </motion.section>
      )}

      {/* Video */}
      {film.video && (
        <motion.section {...reveal} className="mx-auto max-w-[1200px] px-6 pt-14 md:px-10 md:pt-20 lg:px-16">
          <div className={`mx-auto overflow-hidden rounded-3xl border border-stroke bg-black ${vertical ? "max-w-[380px]" : ""}`}>
            <div className={`relative ${vertical ? "aspect-[9/16]" : "aspect-video"}`}>
              <iframe
                src={film.video}
                title={film.title}
                className="absolute inset-0 h-full w-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </motion.section>
      )}

      {/* Hikaye ve künye */}
      <section className="mx-auto grid max-w-[1200px] grid-cols-1 gap-14 px-6 py-16 md:grid-cols-12 md:gap-16 md:px-10 md:py-24 lg:px-16">
        <motion.div {...reveal} className="md:col-span-7">
          <Eyebrow>{film.body ? "Logline" : "Story"}</Eyebrow>
          <p className="text-xl leading-relaxed text-text-primary/90 md:text-2xl">{film.logline}</p>
          {film.body && (
            <div className="mt-12">
              <Eyebrow>{film.ai ? "About" : "Synopsis"}</Eyebrow>
              {film.body.map((p, i) => (
                <p key={i} className="mt-5 text-sm leading-relaxed text-muted first:mt-0 md:text-base">
                  {p}
                </p>
              ))}
            </div>
          )}
        </motion.div>

        <motion.aside {...reveal} transition={{ duration: 0.9, delay: 0.1, ease }} className="md:col-span-5">
          <div className="rounded-3xl border border-stroke bg-surface/40 p-6 md:sticky md:top-28 md:p-8">
            <Eyebrow>Details</Eyebrow>
            <dl className="divide-y divide-stroke">
              {details.map(([k, v]) => (
                <div key={k + v} className="grid grid-cols-5 gap-4 py-3 text-sm">
                  <dt className="col-span-2 text-muted">{k}</dt>
                  <dd className="col-span-3 text-text-primary/90">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.aside>
      </section>

      {/* Festivaller */}
      {festivalLaurels.length > 0 && (
        <motion.section {...reveal} className="mx-auto max-w-[1200px] px-6 pb-16 md:px-10 md:pb-24 lg:px-16">
          <Eyebrow>Festivals</Eyebrow>
          <div className="flex flex-wrap justify-center gap-x-2 gap-y-2 rounded-3xl border border-stroke bg-surface/30 px-4 py-8 md:gap-x-6">
            {festivalLaurels.map((l) => (
              <Laurel key={l.label + l.name} {...l} />
            ))}
          </div>
        </motion.section>
      )}

      {/* Galeri */}
      {film.gallery && (
        <section className="mx-auto max-w-[1200px] px-6 pb-16 md:px-10 md:pb-24 lg:px-16">
          <motion.div {...reveal} className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Location</Eyebrow>
              <h2 className="text-3xl font-light tracking-tight md:text-5xl">
                {film.galleryTitle?.[0] ?? "Behind the"} <span className="font-display italic">{film.galleryTitle?.[1] ?? "scenes"}</span>
              </h2>
            </div>
            {film.galleryNote && <p className="max-w-sm text-sm text-muted">{film.galleryNote}</p>}
          </motion.div>
          <div className="columns-2 gap-4 md:columns-3 md:gap-5">
            {film.gallery.map((src, i) => (
              <motion.button
                key={src}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.06, ease }}
                onClick={() => setOpen(i)}
                className="group mb-4 block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-stroke md:mb-5"
              >
                <img src={src} alt="" loading="lazy" className="w-full transition-transform duration-700 group-hover:scale-105" />
              </motion.button>
            ))}
          </div>
        </section>
      )}

      {/* Önceki / sonraki */}
      <section className="mx-auto max-w-[1200px] px-6 pb-20 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-5 border-t border-stroke pt-10 sm:grid-cols-2">
          {[
            { f: prev, dir: "Previous" },
            { f: next, dir: "Next" },
          ].map(({ f, dir }) => (
            <Link key={dir} to={`/work/${f.slug}`} className={`group relative flex items-center gap-5 overflow-hidden rounded-3xl border border-stroke bg-surface/30 p-4 transition-colors hover:bg-surface ${dir === "Next" ? "sm:flex-row-reverse sm:text-right" : ""}`}>
              <div className="h-20 w-28 shrink-0 overflow-hidden rounded-2xl">
                <img src={f.cover} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted">{dir === "Next" ? "Next →" : "← Previous"}</p>
                <p className="mt-1 font-display text-2xl italic">{f.title}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Link to="/" state={{ scrollTo: film.ai ? "#ai" : "#work" }} className="group relative inline-flex rounded-full text-sm">
            <GradientRing />
            <span className="relative flex items-center gap-2 rounded-full border border-stroke bg-bg px-5 py-2.5 transition-colors group-hover:border-transparent">
              All films
            </span>
          </Link>
        </div>
      </section>

      <Contact />

      <AnimatePresence>
        {open !== null && film.gallery && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/90 p-6 backdrop-blur-md"
          >
            <motion.img
              key={open}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease }}
              src={film.gallery[open]}
              alt=""
              className="max-h-[88vh] max-w-full rounded-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
