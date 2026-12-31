import { useEffect, useRef, useState } from 'react';
import { portfolioCategories, portfolioWorks, type PortfolioCategory, type PortfolioWork } from '../data/aiPortfolio';

const categories = ['All work', ...portfolioCategories] as const;
const inquiryForm = 'https://docs.google.com/forms/d/e/1FAIpQLSePyusHJ_rnL08BFLeUzn6dFHB6Dm5SqPpjKMshEwPHSYkWXQ/viewform?hl=en';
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
    fetch('/ai-portfolio/catalog.json', { signal: controller.signal, credentials: 'same-origin', cache: 'no-store' })
      .then(r => r.ok ? r.json() : [])
      .then((extra: PortfolioWork[]) => { if (Array.isArray(extra)) { const approved = extra.filter(w=>w && w.id && w.title && w.video?.startsWith('https://www.youtube-nocookie.com/embed/')); setWorks([portfolioWorks[0], ...approved, portfolioWorks[1]]); } })
      .catch(() => {});
    return () => controller.abort();
  }, [initialItems]);
  const [filter, setFilter] = useState<Filter>('All work');
  const [playing, setPlaying] = useState<PortfolioWork | null>(null);
  const [search, setSearch] = useState('');
  const introduction = works.find(w => w.id === 'introduction');
  const shown = works.filter(w => w.id !== 'introduction' && (filter === 'All work' || w.category === filter) && `${w.title} ${w.category} ${w.description} ${w.role} ${w.country??""} ${w.client??""} ${w.projectType??""}`.toLowerCase().includes(search.trim().toLowerCase()));
  const featured = works.find(w => w.id === "gag") ?? works[0];
  return <main className="min-h-screen bg-[#0a0a0a] text-text-primary">
    <header className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6 py-7 md:px-12"><a href="/" className="flex items-center gap-3" aria-label="Okan Erünsal home"><img src="/media/avatar.jpg" className="h-10 w-10 rounded-full border border-white/20 object-cover" alt=""/><span className="text-sm font-medium tracking-tight">Okan Erünsal</span></a><span className="rounded-full border border-white/10 px-3 py-2 text-[10px] uppercase tracking-[.16em] text-white/60">Selected work · 2026</span></header>
    <section className="mx-auto max-w-[1440px] px-6 pb-16 pt-11 md:px-12 md:pb-24 md:pt-20">
      <div className="grid items-center gap-10 lg:grid-cols-[.95fr_1.05fr] lg:gap-12">
        <div><p className="mb-5 text-[11px] font-semibold uppercase tracking-[.28em] text-[#9ab5d2]">AI film & visual storytelling</p>
          <h1 className="text-[clamp(3.1rem,6.6vw,7rem)] font-light leading-[.95] tracking-[-.055em]">Award-winning<br/><span className="font-display italic tracking-normal">AI artist</span><span className="font-display italic tracking-normal"> &amp; filmmaker.</span></h1>
          <p className="mt-7 max-w-[35rem] text-base leading-relaxed text-white/65 md:text-lg">I bring a director’s eye to generative filmmaking. From cinematic narrative and animation to hybrid production, the story comes first.</p><p className="mt-4 text-xs text-[#e1ca91]">✦ Best AI Comedy · World AI Cinema Festival 2026</p>
          <div className="mt-8 flex flex-wrap items-center gap-3"><a href={inquiryForm} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#b8cce1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Hire me <span aria-hidden="true">↗</span></a><a href="#selected-work" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white/85 transition-colors hover:border-white/65 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Explore selected work <span aria-hidden="true">↓</span></a></div><p className="mt-3 text-xs text-white/45">Tell me about your project. No account required.</p>
        </div>
        {introduction ? <button onClick={()=>setPlaying(introduction)} className="group block w-full overflow-hidden rounded-[22px] border border-white/10 bg-[#141414] text-left transition-colors hover:border-white/35 focus:outline focus:outline-2 focus:outline-white" aria-label="Play Introduction"><img src={introduction.cover} alt="Directed, not prompted. Okan Erünsal introduction" loading="eager" className="aspect-video w-full bg-black object-contain"/><div className="flex items-center justify-between gap-4 px-5 py-4 md:px-6"><div><p className="text-[10px] uppercase tracking-[.16em] text-[#9ab5d2]">Meet the director · {introduction.duration}</p><h2 className="mt-1 font-display text-2xl italic md:text-3xl">Introduction</h2></div><span className="shrink-0 rounded-full border border-white/25 p-3 transition-colors group-hover:bg-white group-hover:text-black"><PlayIcon/></span></div></button> : <a href={featured.detail} className="group block overflow-hidden rounded-[22px] border border-white/10 bg-[#141414] hover:border-white/35" aria-label="View GAG teaser and film details"><img src={featured.cover} alt="GAG: Bird Terror film poster" loading="eager" className="aspect-video w-full bg-black object-contain"/><div className="flex items-center justify-between gap-4 px-5 py-4"><div><p className="text-xs text-[#e1ca91]">✦ Best AI Comedy · 2026</p><h2 className="mt-1 font-display text-3xl italic">GAG: Bird Terror</h2></div><span className="shrink-0 rounded-full border border-white/25 p-3 group-hover:bg-white group-hover:text-black"><PlayIcon/></span></div></a>}
      </div>
    </section>
    <section aria-label="Creator programs and residency" className="mx-auto max-w-[1440px] px-6 pb-12 md:px-12 md:pb-16">
      <div className="flex flex-col gap-5 border-t border-white/10 pt-6 md:flex-row md:items-center md:gap-8">
        <p className="shrink-0 text-[10px] uppercase tracking-[.22em] text-[#9ab5d2]">Creator programs<br className="hidden md:block"/><span className="md:hidden"> </span>&amp; residency</p>
        <div className="grid min-w-0 flex-1 grid-cols-1 gap-4 sm:grid-cols-3 md:gap-8">
          <div className="flex min-w-0 items-center gap-3 sm:flex-col sm:items-start sm:gap-2">
            <div className="flex h-12 w-[144px] shrink-0 items-center"><img src="/media/partners/dreamina.svg" alt="Dreamina" className="h-6 w-auto max-w-full"/></div>
            <span className="text-xs leading-relaxed text-white/65">Creative Partner Program (CPP)</span>
          </div>
          <div className="flex min-w-0 items-center gap-3 sm:flex-col sm:items-start sm:gap-2">
            <div className="flex h-12 w-[144px] shrink-0 items-center"><div className="flex h-10 items-center rounded-md bg-white px-2"><img src="/media/partners/runway.png" alt="Runway" className="h-6 w-auto"/></div></div>
            <span className="text-xs leading-relaxed text-white/65">Creator Partner · Runway Rewards</span>
          </div>
          <div className="flex min-w-0 items-center gap-3 sm:flex-col sm:items-start sm:gap-2">
            <div className="flex h-12 w-[144px] shrink-0 items-center"><img src="/media/partners/flick.png" alt="Flick" className="h-10 w-10 rounded-md object-contain"/><span className="ml-2 text-sm font-medium text-white/85">Flick.art</span></div>
            <span className="text-xs leading-relaxed text-white/65">Winter 2027 Filmmaker Resident</span>
          </div>
        </div>
      </div>
    </section>
    <section id="selected-work" className="mx-auto max-w-[1440px] scroll-mt-8 border-t border-white/10 px-6 pb-20 pt-12 md:px-12 md:pt-16">
      <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-[10px] uppercase tracking-[.25em] text-[#9ab5d2]">Portfolio / selected works</p><h2 className="mt-3 text-5xl tracking-tight md:text-6xl">Made with <span className="font-display italic">intention.</span></h2></div><label className="w-full text-xs text-white/60 sm:w-64"><span className="sr-only">Search portfolio</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search work…" type="search" className="w-full rounded-full border border-white/15 bg-white/[.04] px-5 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#9ab5d2] focus:outline-none"/></label></div>
      <div className="my-9 flex flex-wrap gap-2" aria-label="Filter portfolio">{categories.map(c=><button key={c} onClick={()=>setFilter(c)} aria-pressed={filter===c} className={`rounded-full border px-4 py-2.5 text-xs font-medium transition-colors ${filter===c?'border-white bg-white text-black':'border-white/15 bg-transparent text-white/70 hover:border-white/60 hover:text-white'}`}>{c}</button>)}</div>
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3" aria-live="polite">{shown.map(w=> <article key={w.id} className="group">
        {w.pending ? <div className="block w-full overflow-hidden rounded-2xl border border-white/10 bg-black"><img alt={w.title+" cover"} src={w.cover} loading="lazy" className="aspect-video w-full object-contain"/></div> : w.video ? <button onClick={()=>setPlaying(w)} className="block w-full overflow-hidden rounded-2xl border border-white/10 bg-black text-left transition-colors hover:border-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" aria-label={`Play ${w.title}`}><img alt={w.title+' cover'} src={w.cover} loading="lazy" className="aspect-video w-full object-contain"/></button> : <a href={w.detail} className="block overflow-hidden rounded-2xl border border-white/10 bg-black transition-colors hover:border-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" aria-label={`View ${w.title}`}><img alt={w.title+' cover'} src={w.cover} loading="lazy" className="aspect-video w-full object-contain"/></a>}
        <div className="mt-4 flex items-center justify-between gap-3"><span className="text-[10px] uppercase tracking-[.16em] text-[#9ab5d2]">{w.category} · {w.year}</span><span className="shrink-0 text-xs text-white/55">{w.duration}</span></div>
        <div className="mt-2 flex items-start justify-between gap-3"><h3 className="min-w-0 font-display text-3xl italic">{w.title}</h3>{!w.pending&&(w.video||w.detail)&&<button type="button" onClick={()=>w.video?setPlaying(w):window.location.assign(w.detail!)} aria-label={`Watch ${w.title}`} className="shrink-0 rounded-full border border-white/15 p-2 text-white/80 transition-colors hover:bg-white hover:text-black"><PlayIcon/></button>}</div>
        {(w.country||w.client||w.projectType)&&<p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/55">{[w.country,w.client,w.projectType].filter(Boolean).map((v,i)=><span key={v}>{i>0&&<span className="mr-2 text-white/30">·</span>}{v}</span>)}</p>}
        <p className="mt-3 text-sm leading-relaxed text-white/65">{w.description}</p><p className="mt-3 text-xs text-white/40">{w.role}{w.label&&<span> · {w.label}</span>}{w.pending&&<span> · Draft</span>}</p>{w.award&&<p className="mt-2 text-xs text-[#e1ca91]">✦ {w.award}</p>}
      </article>)}<div hidden={shown.length>0} className="col-span-full rounded-xl border border-dashed border-white/15 py-12 px-6 text-center text-white/50">{search?'No matching work. Try another search.':'Selected examples will be added here.'}</div></div>
    </section>
    <footer className="border-t border-white/10"><div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-8 px-6 py-12 md:px-12"><div><p className="text-[10px] uppercase tracking-[.2em] text-[#9ab5d2]">Available for projects</p><h2 className="mt-4 font-display text-4xl italic md:text-5xl">Let’s make something.</h2><p className="mt-2 text-sm text-white/60">Direction · AI video production · creative development</p><div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-4"><a href={inquiryForm} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#b8cce1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Hire me <span aria-hidden="true">↗</span></a><a href="mailto:erunsalokan@gmail.com" className="inline-block border-b border-white/40 pb-1 text-sm text-white/80 hover:text-white">erunsalokan@gmail.com</a></div></div><span className="text-xs text-white/40">© 2026 Okan Erünsal</span></div></footer>
    {playing&&<VideoDialog work={playing} onClose={()=>setPlaying(null)}/>}
  </main>;
}
