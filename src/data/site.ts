// Tüm metinler ve linkler burada. Siteyi güncellemek için çoğu zaman sadece bu dosya yeter.

export const site = {
  name: "Okan Erünsal",
  initials: "OE",
  email: "okanerunsal@kaltfilm.com",
  heroVideo: "/media/video/hero.mp4",
  heroPoster: "/media/works/no-other-way.jpg",
  portrait: "/media/okan-erunsal.jpg",
  avatar: "/media/avatar.jpg",
  themes: ["memory", "borders", "loneliness", "belonging", "utopia", "silence", "the absurd"],
  socials: [
    { label: "Instagram", href: "https://instagram.com/okanerunsal" },
    { label: "Vimeo", href: "https://vimeo.com/okanerunsal" },
    { label: "Kaltfilm", href: "https://www.kaltfilm.com/" },
  ],
  bio: [
    "A graduate of Istanbul University’s Department of Radio, Cinema, and Television, Okan Erünsal is the co-founder of Kaltfilm, a creative studio that produces films and campaigns and runs social media for brands and major international NGOs, with a strong focus on human rights and a high-end cinematic perspective. He bridges extensive professional production expertise with a directorial vision that blends social impact with aesthetic depth.",
    "Following his debut film Mavi Kelebek (2019), which was featured in the Turkish Films Market at the Cannes Film Festival, he wrote and directed the short films Had (2020) and Hiçbir Türlü (2022) with the support of the Ministry of Culture.",
    "Currently, Okan Erünsal is developing his first feature film, Bu Size İyi Gelmiyor, awarded the Ministry of Culture’s Screenplay Development Grant. His work explores the intersections of memory, conscience, and social amnesia through a multidisciplinary cinematic lens.",
  ],
};

export type Film = {
  slug: string;
  title: string;
  year: string;
  kind: string;
  duration?: string;
  logline: string;
  body?: string[];
  laurels?: { label: string; items: string[] }[];
  credits: [string, string][];
  support?: { label: string; name: string; year?: string }[]; // laurel olarak gösterilen destek ve programlar
  video?: string; // iframe src
  videoAspect?: "16/9" | "9/16";
  gallery?: string[];
  galleryNote?: string;
  galleryTitle?: [string, string];
  cover: string;
  ai?: boolean;
};

const ccv = (id: string) =>
  `https://www-ccv.adobe.io/v1/player/ccv/${id}/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View`;

export const films: Film[] = [
  {
    slug: "its-not-good-for-you",
    title: "It’s Not Good For You",
    year: "2026",
    kind: "Feature film · In development",
    logline:
      "The fragile existence of Ercek Village, built on years of collective forgetting, begins to shatter when a thawing lake magically awakens long-buried memories.",
    body: [
      "Ercek Village is an eerie place built around a lake they call “Donar” (The Freezer), which has been frozen for years. Here, the dead are forgotten; no names are carved on gravestones. However, unlike the others, middle-school-aged Ahmet remembers the dead. With the unexpected thawing of Donar, two children unknown to anyone in the village emerge.",
      "Following a fire, Tunç, a young gendarme dispatched to investigate, realizes these children are connected to a dark event from the past. His amateur investigation leads to child labor in the local mine and crimes erased from the village’s collective memory. As people begin to remember, unrest grows, and suppressed guilt surfaces.",
      "Once Donar melts, the village’s false cheer vanishes. Ahmet cooperates with Tunç to reverse the unfolding chaos. As Tunç gets closer to the truth, he realizes this is not an isolated incident, but a crime silently shared by the entire village.",
      "It’s Not Good For You is an atmospheric tale exploring forgetting as a shield, and remembering as an inevitable reckoning.",
    ],
    credits: [["Writer & Director", "Okan Erünsal"], ["Producers", "Aslıhan Örün, Okan Erünsal"], ["Production", "Kaltfilm"], ["Script Consultant", "Ümit Ünal"], ["Project Consultant", "Zeynep Atakan"], ["Poster Design", "Fatma Nurcihan Kılınç"]],
    support: [
      { label: "Selected", name: "TorinoFilmLab · TFL Next", year: "2026" },
      { label: "Selected", name: "M2 Film Lab", year: "2026" },
      { label: "Screenplay & Dialogue Writing Grant", name: "Ministry of Culture, Türkiye", year: "2025" },
    ],
    video: ccv("EysC6Hh7g7R"),
    videoAspect: "9/16",
    galleryTitle: ["Finding the", "lake"],
    galleryNote: "First visit to the filming location. Çengilli Village and the frozen lake, Kars, eastern Türkiye. March 2026.",
    gallery: [
      "/media/gallery/ingfy/02.jpg",
      "/media/gallery/ingfy/03.jpg",
      "/media/gallery/ingfy/04.jpg",
      "/media/gallery/ingfy/05.jpg",
      "/media/gallery/ingfy/06.jpg",
      "/media/gallery/ingfy/07.jpg",
      "/media/gallery/ingfy/08.jpg",
      "/media/gallery/ingfy/09.jpg",
      "/media/gallery/ingfy/10.jpg",
      "/media/gallery/ingfy/11.jpg",
      "/media/gallery/ingfy/12.jpg",
      "/media/gallery/ingfy/13.jpg",
      "/media/gallery/ingfy/14.jpg",
      "/media/gallery/ingfy/15.jpg",
      "/media/gallery/ingfy/16.jpg",
      "/media/gallery/ingfy/17.jpg",
      "/media/gallery/ingfy/18.jpg",
      "/media/gallery/ingfy/19.jpg"
    ],
    cover: "/media/works/its-not-good-for-you-work-in-progress.jpg",
  },
  {
    slug: "no-other-way",
    title: "No Other Way",
    year: "2026",
    kind: "Short film",
    duration: "4.5 min",
    logline:
      "Late at night in Istanbul, a young woman is stranded outside a metro station as the final closure announcement rings out. She offers to split a cab with another woman her age. Then the driver starts picking up strangers along the way, “they’re heading the same way”, until the back seat becomes a pressure cooker and she sits wedged in, in numb silence.",
    laurels: [{ label: "Official selection", items: ["Izmir International Short Film Festival 2026"] }],
    credits: [["Writer & Director", "Okan Erünsal"], ["Producer", "Aslıhan Örün"], ["Production", "Kaltfilm"], ["In collaboration with", "Anlatı Gücü İttifakı, ÜniKuir"]],
    video: ccv("H9IGdDgJL5Z"),
    cover: "/media/works/no-other-way.jpg",
  },
  {
    slug: "not-in-a-million-years",
    title: "Not in a Million Years",
    year: "2022",
    kind: "Short film",
    duration: "16 min",
    logline:
      "Hidayet, 51, runs a dry-cleaner’s and lives alone. When the army calls him up for a mobilization exercise, he starts wondering who will see him off. A dead bird on the neighbour’s roof leaves him wrestling with the thought of dying alone, without a grave.",
    laurels: [
      { label: "Finalist", items: ["Baku International Film Festival", "Vesuvio International Movie Awards"] },
      {
        label: "Official selection",
        items: ["Izmir International Short Film Festival", "Istanbul International Nartugan Film Festival", "Göbeklitepe Film Days", "Taste of Anatolia"],
      },
    ],
    credits: [["Writer & Director", "Okan Erünsal"], ["Production", "Kaltfilm"], ["Supported by", "Turkish Ministry of Culture"]],
    video: ccv("TC7WDwwwzya"),
    cover: "/media/works/not-in-a-million-years.jpg",
  },
  {
    slug: "blue-butterfly",
    title: "Blue Butterfly",
    year: "2019",
    kind: "Short documentary",
    duration: "23 min",
    logline:
      "Two South Korean painters set out from Turkey on an artistic quest for utopia. In Ukraine they stop, talk about art and take a break. Even on the most sacred road, they are only human: like a butterfly, their utopia lives only as long as it took to be born.",
    laurels: [
      { label: "Awards", items: ["Anaheim International Film Festival", "The Buddha International Film Festival", "On Art (Poland)"] },
      {
        label: "Finalist",
        items: ["Turkish World Documentary Film Festival", "Firenze FilmCorti", "International Short Film Festival Pune", "Izmit International Short Film Festival"],
      },
      {
        label: "Official selection",
        items: [
          "Oslo Short Film Festival",
          "Guangzhou International Documentary Film Festival",
          "Slemani International Film Festival",
          "Lebanese Independent Film Festival",
          "Fiorenzo Serra Film Festival",
          "Marmaris International Short Film Festival",
        ],
      },
      { label: "Market", items: ["Turkish Films Market, Cannes Film Festival"] },
    ],
    credits: [["Director", "Okan Erünsal"], ["Production", "Kaltfilm"]],
    video: ccv("2GeEYL8_uV8"),
    cover: "/media/works/blue-butterfly.jpg",
  },
  {
    slug: "my-city-my-voice-iii",
    title: "My City My Voice III",
    year: "2024",
    kind: "Documentary",
    logline: "Musicians searching for their sound in their cities; we follow their creative process.",
    credits: [["Director, Editor & Producer", "Okan Erünsal"]],
    video: "https://www.youtube.com/embed/ob7tOiJAyGU",
    cover: "/media/works/my-city-my-voice-iii.jpg",
  },
  {
    slug: "had",
    title: "Had",
    year: "2020",
    kind: "Short film",
    duration: "7 min",
    logline:
      "Ufuk and Ömer, brothers of ten and eleven, live with their parents near the border. After a TV show about fishing, Ömer wants to go fishing, but the lake lies across the border. Their father Mesut, crushed by money worries and everything that limits them, accepts an illegal job. One by one, the whole family tries to cross its limits.",
    laurels: [{ label: "Official selection", items: ["International Uşak Short Film Festival", "Kinosmena"] }],
    credits: [["Writer & Director", "Okan Erünsal"], ["Supported by", "Turkish Ministry of Culture"]],
    video: ccv("7F_sVo7sNyM"),
    cover: "/media/works/had.jpg",
  },
  {
    slug: "cess",
    title: "Cess",
    year: "2020",
    kind: "Short documentary",
    duration: "6 min",
    logline:
      "Cesur has been a shopkeeper in Izmir’s Kemeraltı bazaar for 25 years. As he tells his story, he takes us on a walk through the colourful streets of Kemeraltı.",
    laurels: [{ label: "Official selection", items: ["Izmir International Short Film Festival", "Istanbul International Nartugan Film Festival"] }],
    credits: [["Director", "Okan Erünsal"], ["Production", "Kaltfilm"]],
    video: ccv("MQkbi45PImB"),
    cover: "/media/works/cess-short-doc.jpg",
  },
  {
    slug: "gag-bird-terror",
    title: "GAG (Bird Terror)",
    year: "2026",
    kind: "AI short film",
    duration: "3 min",
    ai: true,
    logline:
      "Every time a tired man in a suit steps out of his building, a crow in the plane tree by the door poops on his head. Hats, umbrellas and seasons change; the crow does not. His shame turns into a nightmare, and he reaches for a saw. Yet everyone on the street wears the same stain, and nobody cares.",
    body: [
      "A deadpan black comedy written and directed by me, planned shot by shot as 3D previz in Blender, built from approved first frames, then generated, edited and mixed. Currently on its festival run; this is the teaser.",
    ],
    credits: [["Writer & Director", "Okan Erünsal"]],
    video: ccv("C2jMDKi9ukk"),
    cover: "/media/works/gag-bird-terror-ai-short-film.jpg",
  },
  {
    slug: "santa-the-yes",
    title: "Santa the Yes",
    year: "2026",
    kind: "AI short film",
    duration: "90 sec",
    ai: true,
    logline:
      "Santa can’t say no to any kid. So the whole neighbourhood got every wish: a chocolate waterfall, a giant teddy bear, a nugget machine, a toy car for everyone. Then the parents came home.",
    body: [
      "A deadpan Christmas comedy written, directed and edited by me for the CapCut #4KforSeedance25 Christmas AI Film Challenge. Every shot was blocked in Blender as 3D previz, built from an approved first frame, tested as a Seedance 2.5 draft and finished in 4K. Santa, eight kids, two parents and a pug stay the same from wides to close-ups.",
    ],
    credits: [["Writer, Director & Editor", "Okan Erünsal"], ["Made for", "CapCut #4KforSeedance25 Christmas AI Film Challenge"]],
    video: ccv("2mGKSq4I7cs"),
    cover: "/media/works/santa-the-yes-ai-short-film.jpg",
  },
];

export const featured = ["its-not-good-for-you", "no-other-way", "not-in-a-million-years", "blue-butterfly"];

export const frames = [
  { src: "/media/stills/its-not-good-for-you-work-in-progress-2.jpg", caption: "It’s Not Good For You · lake Donar" },
  { src: "/media/works/had.jpg", caption: "Had" },
  { src: "/media/stills/its-not-good-for-you-work-in-progress-3.jpg", caption: "It’s Not Good For You · location" },
  { src: "/media/works/gag-bird-terror-ai-short-film.jpg", caption: "GAG (Bird Terror)" },
  { src: "/media/stills/its-not-good-for-you-work-in-progress-4.jpg", caption: "It’s Not Good For You · location" },
  { src: "/media/works/cess-short-doc.jpg", caption: "Cess" },
];

// Danışmanlık seansları. Fiyatlar Upwork'teki consultation ile aynı (30 dk $40, 60 dk $80).
// payUrl: Payoneer odeme linkleri, 20 Aralik 2027'ye kadar gecerli; sonra Payoneer'de yenile.
// bookingUrl doluysa (ör. Cal.com linki) "Book" butonları oraya gider; boşsa hazır doldurulmuş e-posta açar.
export const consult = {
  bookingUrl: "",
  title: "AI filmmaking & AI adoption consultation",
  intro:
    "One-on-one video calls for filmmakers, brands, agencies and creative teams. Bring a script, a scene, a failed generation or a whole production plan. We work on it together on a screen share.",
  sessions: [
    {
      length: "30 min",
      price: "$40",
      name: "Quick fix",
      payUrl: "https://link.payoneer.com/Token?t=328A933C7C124119942A4705C464ACEC&src=pl",
      text: "One clear problem: a shot that won’t behave, a character that keeps changing, which model to use, or a prompt that needs fixing.",
    },
    {
      length: "60 min",
      name: "Deep dive",
      payUrl: "https://link.payoneer.com/Token?t=8DCFAC130C394FA598A91606BE050562&src=pl",
      price: "$80",
      text: "A whole film or workflow: shot list and previz before generating, consistency across shots, voice and lip-sync, edit and sound, or how your team should start using AI.",
    },
  ],
  topics: [
    {
      title: "AI filmmaking",
      items: [
        "Choosing the right model for each shot (Seedance, Kling, Veo, Higgsfield, Midjourney, Seedream)",
        "Keeping characters, outfits and locations consistent across shots",
        "Prompts that control camera, lens and light",
        "Shot list and 3D previz before generating anything",
        "Product and logo accuracy",
        "Lip-sync, voice, editing and sound for a finished film",
      ],
    },
    {
      title: "AI adoption",
      items: [
        "Where AI fits in your production and where it doesn’t",
        "Which tools to start with and what they really cost",
        "A step-by-step workflow your team can repeat",
        "Keeping a director’s eye on quality, story and taste",
      ],
    },
  ],
  steps: [
    "Pick a session and tell me about your project.",
    "I reply within a day with time options. Once we agree, you pay through the secure Payoneer link (card or bank transfer).",
    "We meet on Google Meet or Zoom and work on a shared screen.",
    "Within a day you get a written summary and a project plan with next steps.",
  ],
  faq: [
    {
      q: "Who is this for?",
      a: "Filmmakers, brands, agencies and creative teams who want to make AI video that looks like cinema, or want to bring AI into how they produce.",
    },
    {
      q: "Do I need AI experience?",
      a: "No. Beginners get a clear starting plan; experienced users get help with the hard parts like consistency, camera control and finishing.",
    },
    {
      q: "What do I get after the call?",
      a: "A written meeting summary and a project plan with next steps, within one day.",
    },
    {
      q: "Can you also make the film for me?",
      a: "Yes. If you want me to direct or produce it after the call, I’ll send a separate quote.",
    },
    {
      q: "Which languages and time zone?",
      a: "English or Turkish. I’m based in Istanbul (UTC+3) and work with clients worldwide.",
    },
  ],
};
