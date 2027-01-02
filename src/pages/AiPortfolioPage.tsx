import { useEffect, useRef, useState } from 'react';
import './AiPortfolioPage.css';
import { portfolioCategories, portfolioWorks, type PortfolioCategory, type PortfolioWork } from '../data/aiPortfolio';

const categories = ['All work', ...portfolioCategories] as const;
const inquiryForm = 'https://docs.google.com/forms/d/e/1FAIpQLSePyusHJ_rnL08BFLeUzn6dFHB6Dm5SqPpjKMshEwPHSYkWXQ/viewform?hl=en';
type Filter = 'All work' | PortfolioCategory;

function VideoDialog({ work, onClose }: {work: PortfolioWork, onClose: () => void}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { closeRef.current?.focus(); const handler = (e: KeyboardEvent) => {if (e.key === 'Escape') onClose()}; document.addEventListener('keydown', handler); const old = document.body.style.overflow; document.body.style.overflow = 'hidden'; return () => { document.removeEventListener('keydown', handler); document.body.style.overflow=old; }; }, [onClose]);
  return <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 px-4 py-8 backdrop-blur-lg" role="presentation" onClick={onClose}>
    <section role="dialog" aria-modal="true" aria-label={work.title} onClick={e => e.stopPropagation()} className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#181817] shadow-2xl">
      <div className="flex items-center justify-between gap-4 py-4 pl-5 pr-3"><h2 className="font-display text-2xl italic">{work.title}</h2><button ref={closeRef} onClick={onClose} className="rounded-full border border-white/15 px-4 py-2 text-sm hover:bg-white/10" aria-label="Close video">Close ×</button></div>
      <div style={{aspectRatio: work.aspect ?? '16/9', maxHeight: '72vh', width: work.aspect === '9/16' ? 'min(100%, 40.5vh)' : '100%'}} className="mx-auto bg-black"><iframe className="h-full w-full" src={work.video} title={work.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div>
      <div className="flex items-center justify-between gap-3 px-5 py-4 text-sm"><p className="text-muted">{work.role} · {work.year}</p>{work.video?.includes("youtube-nocookie.com/embed/") && <a href={work.video.replace("https://www.youtube-nocookie.com/embed/", "https://www.youtube.com/watch?v=")} target="_blank" rel="noopener noreferrer" className="text-xs underline text-[#f0ede3]/90">Watch on YouTube</a>}</div>
    </section>
  </div>;
}

const preferred = ['gag', 'santa', 'jail-scene', 'pink-luggage', 'winter-village', 'sunscreen'];
const partners = [
  {name:'Runway', logo:'runway.png', style:'runway', label:'Creator Partner'},
  {name:'Dreamina AI', logo:'dreamina.svg', style:'dreamina', label:'Creative Partner Program (CPP)'},
  {name:'Pollo AI', logo:'pollo.svg', style:'pollo', label:'Creative Partner Program (CPP)'},
  {name:'Flick.art', logo:'flick-white.svg', style:'flick', label:'Winter 2027 Filmmaker Resident'},
];
const awards = [
  {img:'wacf-winner.svg', alt:'Winner – Best AI Comedy, World AI Cinema Festival 2026'},
  {img:'mai.png', alt:'Official Selection – M.AI International AI Short Film Festival 2026'},
  {img:'ai-zone.png', alt:'Official Selection – AI Zone International AI Film Festival 2026'},
  {img:'cine-prague.png', alt:'Official Selection – Cine Prague 2026'},
];
function normalize(w: PortfolioWork): PortfolioWork {
  return w.id === 'jail-scene' ? {...w, title:'AI Hybrid Feature Film', category:'Hybrid Film'} : w;
}
function metadata(w: PortfolioWork) {
  const country = w.country && !/^(türkiye|turkiye|turkey)$/iu.test(w.country.trim()) ? w.country : undefined;
  return [w.id === 'jail-scene' ? 'Live-action → AI' : w.category, country, w.client].filter(Boolean).join(' · ');
}
function PartnerMarquee() {
  return <section className="ap-marquee" aria-label="Creator programs, residency and awards">
    <div className="ap-marquee-mask"><div className="ap-marquee-track">
      {[0,1].map((set)=><div className="ap-logo-set" key={set} aria-hidden={set!==0 ? true : undefined}>
        <p className="ap-marquee-label">Creator programs<br/>&amp; residency</p>
        {partners.map(partner=><div className="ap-logo" key={partner.name}>
          <div className="ap-logo-mark"><img className={partner.style} src={'/media/partners/'+partner.logo} alt={partner.name}/></div>
          <small>{partner.label}</small>
        </div>)}
        <span className="ap-awards-heading">Awards</span>
        {awards.map(award=><img className="ap-laurel" key={award.img} src={'/media/awards/'+award.img} alt={award.alt}/>)}
      </div>)}
    </div></div>
  </section>;
}

function WorkCard({work, onPlay, featured=false, position}: {work:PortfolioWork;onPlay:(w:PortfolioWork)=>void;featured?:boolean;position?:number}) {
  const caption = <><div className="ap-media"><img src={work.cover} alt={work.title+' cover'} loading={featured?'eager':'lazy'} decoding="async"/></div>
    <div className="ap-caption"><div className="ap-caption-text"><b>{work.title}</b><small>{metadata(work)}</small></div><span className="ap-arrow" aria-hidden="true">↗</span></div></>;
  const className = featured ? 'ap-collage-card' : 'ap-work-card';
  const attrs = featured ? {'data-position':position} : {};
  const label = 'View '+work.title;
  if (work.pending) return <article className={className} {...attrs}>{caption}</article>;
  if (work.video) return <button type="button" className={className} {...attrs} aria-label={label} onClick={()=>onPlay(work)}>{caption}</button>;
  return <a className={className} {...attrs} aria-label={label} href={work.detail||'#selected-work'}>{caption}</a>;
}

export default function AiPortfolioPage({ initialItems }: {initialItems?: PortfolioWork[]} = {}) {
  const [works, setWorks] = useState<PortfolioWork[]>(()=> (initialItems ?? portfolioWorks).filter(w=>w.id!=='introduction').map(normalize));
  const [loading, setLoading] = useState(!initialItems);
  useEffect(() => {
    if (initialItems) return;
    const controller = new AbortController();
    fetch('/ai-portfolio/catalog.json', { signal: controller.signal, credentials: 'same-origin', cache: 'no-store' })
      .then(r => r.ok ? r.json() : [])
      .then((extra: PortfolioWork[]) => {
        if (!Array.isArray(extra)) return;
        const approved = extra.filter(w=>w && w.id && w.id!=='introduction' && w.title && w.video?.startsWith('https://www.youtube-nocookie.com/embed/')).map(normalize);
        setWorks([portfolioWorks[0], ...approved, portfolioWorks[1]]);
      }).catch(()=>{}).finally(()=>setLoading(false));
    return ()=>controller.abort();
  },[initialItems]);
  const [filter,setFilter] = useState<Filter>('All work');
  const [playing,setPlaying] = useState<PortfolioWork|null>(null);
  const [search,setSearch] = useState('');
  const remaining = works.filter(w=>!preferred.includes(w.id));
  const shown = remaining.filter(w=>(filter==='All work'||w.category===filter)&&`${w.title} ${w.category} ${w.role} ${w.country??''} ${w.client??''} ${w.projectType??''}`.toLowerCase().includes(search.trim().toLowerCase()));
  const featured = preferred.map(id=>works.find(w=>w.id===id)).filter((w):w is PortfolioWork=>!!w);
  const availableCategories = categories.filter(c=>c==='All work'||remaining.some(w=>w.category===c));
  return <main className="ap-page">
    <header className="ap-nav"><span className="ap-nav-label">Selected work / 26—27</span><nav aria-label="Portfolio navigation"><a href="#selected-work">Work</a><a href={inquiryForm} className="ap-hire" target="_blank" rel="noopener noreferrer">Hire me ↗</a></nav></header>
    <section className="ap-collage" aria-label="Featured films">
      <div className="ap-starfield" aria-hidden="true"/><div className="ap-film-grain" aria-hidden="true"/>
      <h1 className="ap-giant">AI ARTIST</h1>
      <div className="ap-descriptor"><p>Award-winning · 2026</p></div>
      {featured.map(w=><WorkCard key={w.id} work={w} onPlay={setPlaying} featured position={preferred.indexOf(w.id)+1}/>)}
    </section>
    <PartnerMarquee/>
    <section id="selected-work" className="ap-selection" aria-label="Selected work">
      <div className="ap-heading"><h2>Selected work.</h2><label className="ap-search"><span className="sr-only">Search portfolio</span><input value={search} onChange={e=>setSearch(e.target.value)} type="search" placeholder="Search work…"/></label></div>
      <div className="ap-filters" aria-label="Filter portfolio">{availableCategories.map(c=><button key={c} onClick={()=>setFilter(c)} aria-pressed={filter===c}>{c}</button>)}</div>
      <div className="ap-grid" aria-live="polite">{shown.map(w=><WorkCard key={w.id} work={w} onPlay={setPlaying}/>)}{!shown.length&&<p className="ap-empty">{loading?'Loading work…':'No matching work.'}</p>}</div>
    </section>
    <footer className="ap-footer"><a className="ap-hire" href={inquiryForm} target="_blank" rel="noopener noreferrer">Hire me ↗</a><a href="mailto:erunsalokan@gmail.com">erunsalokan@gmail.com</a><span>2026—27</span></footer>
    {playing&&<VideoDialog work={playing} onClose={()=>setPlaying(null)}/>}
  </main>;
}
