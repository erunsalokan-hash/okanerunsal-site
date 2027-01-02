import { site } from "../data/site";

const links = [
  { label: "✨ AI work", href: "/ai-portfolio/" },
  { label: "☕ Book an AI consultation", href: "/consultation/" },
  { label: "🎬 Films", href: "/" },
  { label: "Blog", href: "/blog/" },
  ...site.socials.filter((s) => s.label !== "Instagram"),
];

// Film greni: küçük bir gürültü dokusu resmin üstüne bindirilir.
const grain = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='2.4' intercept='-.7'/%3E%3CfeFuncG type='linear' slope='2.4' intercept='-.7'/%3E%3CfeFuncB type='linear' slope='2.4' intercept='-.7'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E")`;

export default function LinksPage() {
  return (
    <main className="relative isolate min-h-screen px-6 py-16 flex justify-center bg-[#a9c4de] text-[#121c29]">
      <div aria-hidden="true" className="fixed inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: "url(/media/links-bg.jpg)" }}>
        <div className="absolute inset-0 mix-blend-overlay opacity-80" style={{ backgroundImage: grain }} />
      </div>
      <div className="w-full max-w-sm text-center">
        <img src="/media/avatar.jpg" alt={site.name} className="mx-auto h-28 w-28 rounded-full object-cover" />
        <h1 className="mt-5 font-display italic text-4xl">{site.name}</h1>
        <p className="mt-2 text-sm text-[#121c29]/75">Filmmaker · AI artist</p>
        <ul className="mt-9 space-y-3">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="block rounded-full border border-[#121c29]/20 bg-white/45 px-5 py-4 text-sm backdrop-blur-md transition-colors hover:bg-white/70">
                {l.label === "Kaltfilm" && <img src="/media/kalt-mark.png" alt="" className="brightness-0 mr-2 inline-block h-3.5 w-auto align-[-1px]" />}
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
