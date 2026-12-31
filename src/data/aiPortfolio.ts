// Curated, approved-to-share examples only. This repository is public: never add
// confidential client footage or private screener URLs here without clearance.
export const portfolioCategories = [
  'AI Film', '2D Animation', '3D Animation', 'Feature Film', 'Hybrid Film', 'Commercial & Product', 'Experiments'
] as const;
export type PortfolioCategory = typeof portfolioCategories[number];
export type PortfolioWork = {
  id: string;
  title: string;
  category: PortfolioCategory;
  year: string;
  duration: string;
  role: string;
  description: string;
  cover: string;
  // Only approved, rights-cleared playback URLs; YouTube privacy-enhanced embed supported.
  video?: string;
  detail?: string;
  label?: string;
  award?: string;
  country?: string;
  client?: string;
  projectType?: string;
  pending?: boolean;
  comparison?: boolean;
  aspect?: '16/9' | '9/16';
};
export const portfolioWorks: PortfolioWork[] = [
  {
    id: 'gag', title: 'GAG: Bird Terror', category: 'AI Film', year: '2026', duration: '3 min film',
    role: 'Writer · Director', description: 'A deadpan comedy about a man, a crow, and the small humiliations of everyday life.',
    cover: '/media/works/gag-portfolio-cover.jpg', country: 'Türkiye', projectType: 'Independent film',
    detail: '/work/gag-bird-terror/', label: 'Teaser · festival run',
    award: 'Best AI Comedy · World AI Cinema Festival 2026'
  },
  {
    id: 'santa', title: 'Santa the Yes', category: 'AI Film', year: '2026', duration: '90 sec',
    role: 'Writer · Director · Editor', description: 'A Christmas comedy about a Santa who just can’t say no. Planned in 3D previz and finished in 4K.',
    cover: '/media/works/santa-the-yes-ai-short-film.jpg', country: 'Türkiye', projectType: 'Independent film',
    video: 'https://www.youtube-nocookie.com/embed/nzWuJ5Bx2nk',
    detail: '/work/santa-the-yes/', label: '4K · narrative short'
  },
];
