// Her sayfanın başlığı, açıklaması, yapısal verisi (JSON-LD) ve arama motorları için düz metni.
// Hem tarayıcıda (sayfa değişince başlık) hem build'de (statik HTML) kullanılır.
import { consult, films, site } from "../data/site";

export const BASE = "https://okanerunsal.com";

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  image: string;
  jsonLd: object[];
  body: string; // JavaScript çalıştırmayan tarayıcılar için düz HTML
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (p: string) => (p.startsWith("http") ? p : BASE + p);

const person = {
  "@type": "Person",
  "@id": `${BASE}/#person`,
  name: site.name,
  url: BASE + "/",
  image: abs(site.portrait),
  jobTitle: "Filmmaker, writer-director and AI filmmaker",
  description:
    "Istanbul-based writer-director and AI filmmaker, co-founder of Kaltfilm. Fiction, documentary and AI films; AI filmmaking and AI adoption consultation.",
  worksFor: { "@type": "Organization", name: "Kaltfilm", url: "https://www.kaltfilm.com/" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Istanbul University" },
  homeLocation: { "@type": "Place", name: "Istanbul, Türkiye" },
  knowsLanguage: ["en", "tr"],
  knowsAbout: ["Film directing", "Screenwriting", "Documentary film", "AI filmmaking", "AI video generation", "AI adoption for creative teams"],
  sameAs: site.socials.map((s) => s.href),
};

const filmLinks = () =>
  `<ul>${films.map((f) => `<li><a href="/work/${f.slug}/">${esc(f.title)}</a> (${f.year}), ${esc(f.kind)}</li>`).join("")}</ul>`;

const nav = `<p><a href="/">Home</a> · <a href="/consultation/">AI consultation</a> · <a href="mailto:${site.email}">${site.email}</a></p>`;

function home(): PageMeta {
  return {
    path: "/",
    title: `${site.name} | Filmmaker & AI Filmmaker, Istanbul`,
    description:
      "Okan Erünsal is an Istanbul-based writer-director and AI filmmaker, co-founder of Kaltfilm. Fiction, documentary and AI films, plus AI filmmaking consultation.",
    image: abs("/media/works/no-other-way.jpg"),
    jsonLd: [
      { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: BASE + "/", inLanguage: "en" },
      { "@context": "https://schema.org", ...person },
    ],
    body: `<h1>${site.name}, filmmaker</h1><p>Fiction, documentary and AI films. Different tools, one obsession: the story.</p>${site.bio
      .map((p) => `<p>${esc(p)}</p>`)
      .join("")}<h2>Films</h2>${filmLinks()}<h2>AI filmmaking & AI adoption consultation</h2><p>${esc(consult.intro)}</p><p>${consult.sessions
      .map((s) => `${s.length}: ${s.price}`)
      .join(" · ")}. <a href="/consultation/">Details and booking</a></p>${nav}`,
  };
}

function film(f: (typeof films)[number]): PageMeta {
  const director = { "@type": "Person", "@id": `${BASE}/#person`, name: site.name, url: BASE + "/" };
  const support = f.support?.map((s) => `${s.label}: ${s.name}${s.year ? ` (${s.year})` : ""}`) ?? [];
  const laurels = f.laurels?.flatMap((g) => g.items.map((i) => `${g.label}: ${i}`)) ?? [];
  return {
    path: `/work/${f.slug}/`,
    title: `${f.title} (${f.year}) | ${f.kind} by ${site.name}`,
    description: f.logline,
    image: abs(f.cover),
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Movie",
        name: f.title,
        url: `${BASE}/work/${f.slug}/`,
        image: abs(f.cover),
        description: f.logline,
        dateCreated: f.year,
        genre: f.kind,
        director,
        ...(f.credits.some(([k]) => k === "Production") && {
          productionCompany: { "@type": "Organization", name: f.credits.find(([k]) => k === "Production")![1] },
        }),
        ...(laurels.length && { award: laurels }),
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: BASE + "/" },
          { "@type": "ListItem", position: 2, name: f.title, item: `${BASE}/work/${f.slug}/` },
        ],
      },
    ],
    body: `<h1>${esc(f.title)}</h1><p>${esc(f.kind)} · ${f.year}${f.duration ? ` · ${esc(f.duration)}` : ""}. Directed by ${site.name}.</p><p>${esc(
      f.logline
    )}</p>${(f.body ?? []).map((p) => `<p>${esc(p)}</p>`).join("")}${
      support.length || laurels.length ? `<ul>${[...support, ...laurels].map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""
    }<dl>${f.credits.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl><h2>More films</h2>${filmLinks()}${nav}`,
  };
}

function consultation(): PageMeta {
  const url = `${BASE}/consultation/`;
  return {
    path: "/consultation/",
    title: `AI Filmmaking & AI Adoption Consultation | ${site.name}`,
    description:
      "One-on-one AI filmmaking and AI adoption consultation with filmmaker Okan Erünsal: 30 min $40, 60 min $80. Model choice, character consistency, camera control, workflow for teams.",
    image: abs("/media/works/gag-bird-terror-ai-short-film.jpg"),
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: consult.title,
        serviceType: "AI filmmaking consultation",
        url,
        description: consult.intro,
        provider: person,
        areaServed: "Worldwide",
        availableLanguage: ["English", "Turkish"],
        offers: consult.sessions.map((s) => ({
          "@type": "Offer",
          name: `${s.name} (${s.length})`,
          price: s.price.replace("$", ""),
          priceCurrency: "USD",
          description: s.text,
          url,
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: consult.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
    body: `<h1>${esc(consult.title)}</h1><p>${esc(consult.intro)}</p>${consult.sessions
      .map((s) => `<h2>${esc(s.name)}: ${s.length}, ${s.price}</h2><p>${esc(s.text)}</p>`)
      .join("")}${consult.topics
      .map((t) => `<h2>${esc(t.title)}</h2><ul>${t.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`)
      .join("")}<h2>How it works</h2><ol>${consult.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol><h2>Questions</h2>${consult.faq
      .map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`)
      .join("")}${nav}`,
  };
}

export function allPages(): PageMeta[] {
  return [home(), consultation(), ...films.map(film)];
}

export function metaFor(pathname: string): PageMeta {
  const p = pathname.endsWith("/") ? pathname : pathname + "/";
  return allPages().find((m) => m.path === p) ?? home();
}
