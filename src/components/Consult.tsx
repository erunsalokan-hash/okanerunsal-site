import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import GradientRing from "./GradientRing";
import { consult, site } from "../data/site";

const ease = [0.25, 0.1, 0.25, 1] as const;
const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.9, delay: i * 0.1, ease },
});

export function bookingHref(length: string) {
  if (consult.bookingUrl) return consult.bookingUrl;
  const subject = `Consultation request: ${length}`;
  const body = [
    `Hi Okan,`,
    ``,
    `I'd like to book a ${length} consultation.`,
    ``,
    `About my project:`,
    ``,
    `What I want to solve:`,
    ``,
    `My time zone and a few times that work for me:`,
    ``,
  ].join("\n");
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function BookButton({ length, big }: { length: string; big?: boolean }) {
  return (
    <a href={bookingHref(length)} className="group relative inline-flex rounded-full text-sm transition-transform duration-300 hover:scale-105">
      <GradientRing />
      <span
        className={`relative flex items-center gap-2 rounded-full border-2 border-stroke bg-bg transition-colors group-hover:border-transparent ${
          big ? "px-7 py-3.5" : "px-5 py-2.5"
        }`}
      >
        Book {length} <span aria-hidden>↗</span>
      </span>
    </a>
  );
}

export default function Consult({ full = false }: { full?: boolean }) {
  return (
    <section id="consult" className={`relative overflow-hidden bg-bg ${full ? "pb-20 pt-36 md:pb-32 md:pt-44" : "py-20 md:py-32"}`}>
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-200px] top-20 h-[500px] w-[700px] rounded-full opacity-[0.10] blur-3xl accent-gradient"
      />
      <div className="relative mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <motion.div {...reveal()} className="mb-12 max-w-3xl md:mb-16">
          {full ? (
            <h1 className="text-5xl font-light tracking-tight md:text-7xl">
              AI filmmaking & AI adoption <span className="font-display italic">consultation</span>
            </h1>
          ) : (
            <h2 className="text-5xl font-light tracking-tight md:text-7xl">
              Let’s talk <span className="font-display italic">AI</span>
            </h2>
          )}
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted md:text-base">{consult.intro}</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {consult.sessions.map((s, i) => (
            <motion.div key={s.length} {...reveal(i)} className="relative rounded-3xl p-px">
              <span className="accent-gradient-animated absolute inset-0 rounded-3xl opacity-30" />
              <div className="relative flex h-full flex-col rounded-3xl bg-surface p-8 md:p-10">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-display text-4xl italic">{s.name}</p>
                  <p className="text-3xl font-light">{s.price}</p>
                </div>
                <p className="mt-1 text-sm text-muted">{s.length} · video call</p>
                <p className="mt-6 flex-1 text-sm leading-relaxed text-text-primary/80 md:text-base">{s.text}</p>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <BookButton length={s.length} />
                  {s.payUrl && (
                    <a href={s.payUrl} target="_blank" rel="noreferrer" className="text-sm text-muted transition-colors hover:text-text-primary">
                      Time agreed? Pay {s.price} ↗
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 md:mt-24 md:grid-cols-2">
          {consult.topics.map((t, i) => (
            <motion.div key={t.title} {...reveal(i)}>
              <h3 className="mb-5 font-display text-3xl italic">{t.title}</h3>
              <ul className="space-y-3">
                {t.items.map((it) => (
                  <li key={it} className="flex gap-3 text-sm leading-relaxed text-muted md:text-base">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-text-primary/60" />
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div {...reveal()} className="mt-16 md:mt-24">
          <h3 className="mb-8 font-display text-3xl italic">How it works</h3>
          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {consult.steps.map((s, i) => (
              <li key={s} className="rounded-2xl border border-stroke p-6">
                <span className="font-display text-4xl italic text-text-primary/40">{i + 1}</span>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s}</p>
              </li>
            ))}
          </ol>
        </motion.div>

        {full ? (
          <motion.div {...reveal()} className="mt-16 md:mt-24">
            <h2 className="mb-8 font-display text-3xl italic">Questions</h2>
            <dl className="divide-y divide-stroke border-y border-stroke">
              {consult.faq.map((f) => (
                <div key={f.q} className="grid grid-cols-1 gap-2 py-6 md:grid-cols-[1fr_2fr] md:gap-10">
                  <dt className="text-base text-text-primary">{f.q}</dt>
                  <dd className="text-sm leading-relaxed text-muted md:text-base">{f.a}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-12 flex flex-wrap gap-4">
              {consult.sessions.map((s) => (
                <BookButton key={s.length} length={s.length} big />
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div {...reveal()} className="mt-12">
            <Link to="/consultation" className="text-sm text-muted transition-colors hover:text-text-primary">
              Questions and details →
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}
