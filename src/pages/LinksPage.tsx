import { site } from "../data/site";

const links = [
  { label: "✨ AI work", href: "/ai-portfolio/" },
  { label: "☕ Book an AI consultation", href: "/consultation/" },
  { label: "🎬 Films", href: "/" },
  { label: "Blog", href: "/blog/" },
  ...site.socials.filter((s) => s.label !== "Instagram"),
];

// Indigo: koyu laciverdin üstünde eğik, bulanık ışık şeritleri.
const streaks = [
  { top: "4%", height: "7%", color: "#5955E6", opacity: 0.85 },
  { top: "13%", height: "3%", color: "#C7D3FB", opacity: 0.75 },
  { top: "22%", height: "9%", color: "#433FA4", opacity: 0.9 },
  { top: "52%", height: "6%", color: "#18135B", opacity: 1 },
  { top: "79%", height: "3%", color: "#C7D3FB", opacity: 0.5 },
  { top: "86%", height: "10%", color: "#5955E6", opacity: 0.9 },
];

export default function LinksPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden px-6 py-16 flex justify-center" style={{ background: "linear-gradient(180deg,#18135B 0%,#010011 55%,#18135B 100%)" }}>
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {streaks.map((s) => (
          <div key={s.top} className="absolute -left-1/4 w-[150%] -rotate-[14deg] blur-2xl" style={{ top: s.top, height: s.height, background: s.color, opacity: s.opacity }} />
        ))}
      </div>
      <div className="w-full max-w-sm text-center">
        <img src="/media/avatar.jpg" alt={site.name} className="mx-auto h-28 w-28 rounded-full object-cover" />
        <h1 className="mt-5 font-display italic text-4xl">{site.name}</h1>
        <p className="mt-2 text-sm text-white/70">Filmmaker · AI films · Istanbul</p>
        <ul className="mt-9 space-y-3">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="block rounded-full border border-white/20 bg-black/40 px-5 py-4 text-sm backdrop-blur-md transition-colors hover:bg-white/15">
                {l.label === "Kaltfilm" && <img src="/media/kalt-mark.png" alt="" className="mr-2 inline-block h-3.5 w-auto align-[-1px]" />}
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
