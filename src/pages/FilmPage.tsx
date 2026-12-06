import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { films } from "../data/site";
import Contact from "../components/Contact";
import GradientRing from "../components/GradientRing";

export default function FilmPage() {
  const { slug } = useParams();
  const idx = films.findIndex((f) => f.slug === slug);
  const film = films[idx];
  if (!film)
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-6">
        <p className="font-display text-5xl italic">Film not found</p>
        <Link to="/" className="text-muted hover:text-text-primary">← Back home</Link>
      </main>
    );
  const next = films[(idx + 1) % films.length];

  return (
    <main>
      <section className="relative flex h-[70vh] min-h-[480px] items-end overflow-hidden">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: [0.25, 0.1, 0.25, 1] }}
          src={film.cover}
          alt={film.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-bg to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pb-12 md:px-10 lg:px-16">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted">
            {film.year} · {film.kind}
            {film.duration ? ` · ${film.duration}` : ""}
          </p>
          <h1 className="font-display text-5xl italic leading-[0.95] md:text-7xl lg:text-8xl">{film.title}</h1>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-12 md:px-10 md:py-16 lg:px-16">
        {film.video && (
          <div className="mb-14 overflow-hidden rounded-3xl border border-stroke bg-surface">
            <div className="relative aspect-video">
              <iframe
                src={film.video}
                title={film.title}
                className="absolute inset-0 h-full w-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-lg leading-relaxed text-text-primary/90 md:text-xl">{film.logline}</p>
            {film.body?.map((p, i) => (
              <p key={i} className="mt-5 text-sm leading-relaxed text-muted md:text-base">{p}</p>
            ))}
            <p className="mt-10 border-t border-stroke pt-6 text-sm text-muted">{film.credits}</p>
          </div>
          {film.laurels && (
            <aside className="space-y-8 md:col-span-5">
              {film.laurels.map((l) => (
                <div key={l.label}>
                  <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted">{l.label}</p>
                  <ul className="space-y-2">
                    {l.items.map((it) => (
                      <li key={it} className="font-display text-xl italic text-text-primary/90">{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </aside>
          )}
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-stroke pt-10 sm:flex-row">
          <Link to="/" state={{ scrollTo: "#work" }} className="text-sm text-muted transition-colors hover:text-text-primary">
            ← All films
          </Link>
          <Link to={`/work/${next.slug}`} className="group relative inline-flex rounded-full text-sm">
            <GradientRing />
            <span className="relative flex items-center gap-2 rounded-full border border-stroke bg-bg px-5 py-2.5 transition-colors group-hover:border-transparent">
              Next: <span className="font-display italic">{next.title}</span> →
            </span>
          </Link>
        </div>
      </section>
      <Contact />
    </main>
  );
}
