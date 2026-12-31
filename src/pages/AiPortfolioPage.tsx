import { useEffect, useRef, useState } from 'react';
import { portfolioCategories, portfolioWorks, type PortfolioCategory, type PortfolioWork } from '../data/aiPortfolio';

const categories = ['All work', ...portfolioCategories] as const;
type Filter = 'All work' | PortfolioCategory;

function PlayIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true"><path d="M9 5.7v12.6L19 12 9 5.7Z"/></svg>;
}

function VideoDialog({ work, onClose }: {work: PortfolioWork, onClose: () => void}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { closeRef.current?.focus(); const handler = (e: KeyboardEvent) => {if (e.key === 'Escape') onClose()}; document.addEventListener('keydown', handler); const old = document.body.style.overflow; document.body.style.overflow = 'hidden'; return () => { document.removeEventListener('keydown', handler); document.body.style.overflow=old; }; }, [onClose]);
  return <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 px-4 py-8 backdrop-blur-lg" role="presentation" onClick={onClose}>
    <section role="dialog" aria-modal="true" aria-label={work.title} onClick={e => e.stopPropagation()} className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#111] shadow-2xl">
      <div className="flex items-center justify-between gap-4 py-4 pl-5 pr-3"><h2 className="font-display text-2xl italic">{work.title}</h2><button ref={closeRef} onClick={onClose} className="rounded-full border border-white/15 px-4 py-2 text-sm hover:bg-white/10" aria-label="Close video">Close ×</button></div>
      <div style={{aspectRatio: work.aspect ?? '16/9', maxHeight: '72vh', width: work.aspect === '9/16' ? 'min(100%, 40.5vh)' : '100%'}} className="mx-auto bg-black"><iframe className="h-full w-full" src={work.video} title={work.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div>
      <div className="flex items-center justify-between gap-3 px-5 py-4 text-sm"><p className="text-muted">{work.role} · {work.year}</p>{work.video?.includes("youtube-nocookie.com/embed/") && <a href={work.video.replace("https://www.youtube-nocookie.com/embed/", "https://www.youtube.com/watch?v=")} target="_blank" rel="noopener noreferrer" className="text-xs underline text-white/80">Watch on YouTube</a>}</div>
    </section>
  </div>;
}

export default function AiPortfolioPage({ initialItems }: {initialItems?: PortfolioWork[]} = {}) {
  const [works, setWorks] = useState<PortfolioWork[]>(initialItems ?? portfolioWorks);
  useEffect(() => {
    if (initialItems) return;
    const controller = new AbortController();
    fetch('/ai-portfolio/catalog.json', { signal: controller.signal, credentials: 'same-origin' })
      .then(r => r.ok ? r.json() : [])
      .then((extra: PortfolioWork[]) => { if (Array.isArray(extra)) { const approved = extra.filter(w=>w && w.id && w.title && w.video?.startsWith('https://www.youtube-nocookie.com/embed/')); setWorks([portfolioWorks[0], ...approved, portfolioWorks[1]]); } })
      .catch(() => {});
    return () => controller.abort();
  }, [initialItems]);
  const [filter, setFilter] = useState<Filter>('All work');
  const [playing, setPlaying] = useState<PortfolioWork | null>(null);
  const [search, setSearch] = useState('');
  const shown = works.filter(w => (filter === 'All work' || w.category === filter) && `${w.title} ${w.category} ${w.description} ${w.role}`.toLowerCase().includes(search.trim().toLowerCase()));
  const featured = works.find(w => w.id === "gag") ?? works[0];
  return <main className="min-h-screen bg-[#0a0a0a] text-text-primary">
    <header className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6 py-7 md:px-12"><a href="/" className="flex items-center gap-3" aria-label="Okan Erünsal home"><img src="/media/avatar.jpg" className="h-10 w-10 rounded-full border border-white/20 object-cover" alt=""/><span className="text-sm font-medium tracking-tight">Okan Erünsal</span></a><span className="rounded-full border border-white/10 px-3 py-2 text-[10px] uppercase tracking-[.16em] text-white/60">Selected work · 2026</span></header>
    <section className="mx-auto max-w-[1440px] px-6 pb-16 pt-11 md:px-12 md:pb-24 md:pt-20">
      <div className="grid items-center gap-10 lg:grid-cols-[.95fr_1.05fr] lg:gap-12">
        <div><p className="mb-5 text-[11px] font-semibold uppercase tracking-[.28em] text-[#9ab5d2]">AI film & visual storytelling</p>
          <h1 className="text-[clamp(3.1rem,6.6vw,7rem)] font-light leading-[.95] tracking-[-.055em]">Award-winning<br/><span className="font-display italic tracking-normal">AI artist</span><span className="font-display italic tracking-normal"> &amp; filmmaker.</span></h1>
          <p className="mt-7 max-w-[35rem] text-base leading-relaxed text-white/65 md:text-lg">I bring a director’s eye to generative filmmaking. From cinematic narrative and animation to hybrid production, the story comes first.</p>
          <a href="#selected-work" className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-[#b8cce1] focus:outline focus:outline-2 focus:outline-white">Explore selected work <span aria-hidden="true">↓</span></a>
        </div>
        <a href={featured.detail} className="group relative overflow-hidden rounded-[22px] border border-white/10 bg-[#171717]" aria-label="View GAG teaser and film details"><img src={featured.cover} alt="GAG: Bird Terror film still" loading="eager" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"/><div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/10 to-transparent"/><span className="absolute left-5 top-5 rounded-full bg-black/75 px-3 py-2 text-[10px] uppercase tracking-[.13em] text-white/90 backdrop-blur-sm">Featured film</span><div className="absolute inset-x-0 bottom-0 p-5 md:p-7"><span className="inline-flex items-center gap-2 rounded-full border border-[#d5bd83]/40 bg-black/50 px-3 py-2 text-[10px] font-medium uppercase tracking-wider text-[#e1ca91]">✦ Best AI Comedy · 2026</span><div className="mt-4 flex items-end justify-between gap-3"><div><h2 className="font-display text-4xl italic">GAG: Bird Terror</h2><p className="mt-1 text-xs text-white/75">World AI Cinema Festival</p></div><span className="rounded-full border border-white/25 bg-black/50 p-4 group-hover:bg-white group-hover:text-black"><PlayIcon/></span></div></div></a>
      </div>
    </section>
    <section id="selected-work" className="mx-auto max-w-[1440px] scroll-mt-8 border-t border-white/10 px-6 pb-20 pt-12 md:px-12 md:pt-16">
      <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-[10px] uppercase tracking-[.25em] text-[#9ab5d2]">Portfolio / selected works</p><h2 className="mt-3 text-5xl tracking-tight md:text-6xl">Made with <span className="font-display italic">intention.</span></h2></div><label className="w-full text-xs text-white/60 sm:w-64"><span className="sr-only">Search portfolio</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search work…" type="search" className="w-full rounded-full border border-white/15 bg-white/[.04] px-5 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#9ab5d2] focus:outline-none"/></label></div>
      <div className="my-9 flex flex-wrap gap-2" aria-label="Filter portfolio">{categories.map(c=><button key={c} onClick={()=>setFilter(c)} aria-pressed={filter===c} className={`rounded-full border px-4 py-2.5 text-xs font-medium transition-colors ${filter===c?'border-white bg-white text-black':'border-white/15 bg-transparent text-white/70 hover:border-white/60 hover:text-white'}`}>{c}</button>)}</div>
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3" aria-live="polite">{shown.map(w=> <article key={w.id} className="group">
        {w.pending ? <div className="relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-[#171717] text-left"><img alt={w.title+" film still"} src={w.cover} loading="lazy" className="aspect-video w-full object-cover"/><span className="absolute top-3 left-3 rounded-full bg-black/75 px-3 py-1.5 text-[10px] uppercase tracking-wider">Ready for upload · draft</span></div> : w.video ? <button onClick={()=>setPlaying(w)} className="relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-[#171717] text-left transition-colors hover:border-white/35" aria-label={`Play ${w.title}`}><img alt={w.title+' film still'} src={w.cover} loading="lazy" className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"/><span className="absolute bottom-4 right-4 rounded-full bg-black/70 p-3 backdrop-blur-sm"><PlayIcon/></span><span className="absolute top-3 left-3 rounded-full bg-black/70 px-3 py-1.5 text-[10px] uppercase tracking-wider">{w.comparison ? "Hybrid film" : (w.label??w.duration)}</span></button> : <a href={w.detail} className="relative block overflow-hidden rounded-2xl border border-white/10 bg-[#171717] hover:border-white/35" aria-label={`View ${w.title}`}><img alt={w.title+' film still'} src={w.cover} loading="lazy" className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"/><span className="absolute bottom-4 right-4 rounded-full bg-black/70 p-3 backdrop-blur-sm"><PlayIcon/></span><span className="absolute top-3 left-3 rounded-full bg-black/70 px-3 py-1.5 text-[10px] uppercase tracking-wider">{w.label??w.duration}</span></a>}
        <div className="mt-4 flex items-center justify-between gap-3"><span className="text-[10px] uppercase tracking-[.16em] text-[#9ab5d2]">{w.category} · {w.year}</span><span className="text-xs text-white/45">{w.duration}</span></div><h3 className="mt-2 font-display text-3xl italic">{w.title}</h3><p className="mt-2 text-sm leading-relaxed text-white/65">{w.description}</p><p className="mt-3 text-xs text-white/40">{w.role}</p>{w.award&&<p className="mt-2 text-xs text-[#e1ca91]">✦ {w.award}</p>}
      </article>)}<div hidden={shown.length>0} className="col-span-full rounded-xl border border-dashed border-white/15 py-12 px-6 text-center text-white/50">{search?'No matching work. Try another search.':'Selected examples will be added here.'}</div></div>
    </section>
    <footer className="border-t border-white/10"><div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-8 px-6 py-12 md:px-12"><div><p className="text-[10px] uppercase tracking-[.2em] text-[#9ab5d2]">Available for projects</p><h2 className="mt-4 font-display text-4xl italic md:text-5xl">Let’s make something.</h2><p className="mt-2 text-sm text-white/60">Direction · AI video production · creative development</p></div><span className="text-xs text-white/40">© 2026 Okan Erünsal</span></div></footer>
    {playing&&<VideoDialog work={playing} onClose={()=>setPlaying(null)}/>}
  </main>;
}
