export const site = {
  name: "Nag Aditya Vajjhala",
  shortName: "Aditya Vajjhala",
  monogram: "NAV",
  role: "Artist / Designer / Writer under Adixmp",
  tagline:
    "A cinematic portfolio of posters, fine art, writing, and designed objects — shaped by atmosphere, narrative, and visual direction.",
  location: "Bhubaneswar + global",
  year: "2026",
  email: "nagadityavajjhala@gmail.com",
  phone: "+91 9114549871",
  phoneHref: "tel:+919114549871",
  cv: "/known/Nag-Aditya-Vajjhala-CV.pdf",
  cvFilename: "Nag Aditya Vajjhala — CV.pdf",
  links: {
    linkedin: "https://www.linkedin.com/in/iamnag/",
    instagram: "https://www.instagram.com/nagadityavajjhala",
    medium: "https://medium.com/@adixmp",
    vara: "https://vara-workspaces.vercel.app/",
    site: "https://nagadityavajjhala.github.io/known/",
  },
} as const

export const nav = [
  { label: "Programme", href: "#reels" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Exhibition", href: "#exhibition" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
] as const

export const tickerItems = [
  "I draw what I feel",
  "I design what I mean",
  "I write what I see",
  "I build what I imagine",
  "Artist · Designer · Writer",
  "Founder of Vara",
  "Posters · Fine art · Writing",
]

export type ProgrammeItem = {
  n: string
  title: string
  href: string
  desc: string
  label: string
  preview: string
}

export const programme: ProgrammeItem[] = [
  {
    n: "01",
    title: "Movie Posters",
    href: "#posters",
    desc: "Film mood, typography, grain, and cinematic composition.",
    label: "Six poster studies",
    preview: "/known/images/posters/movie/nuremberg.webp",
  },
  {
    n: "02",
    title: "Medium Writing",
    href: "#writing",
    desc: "Film criticism, history, visual analysis, and personal essays.",
    label: "Medium / Adixmp",
    preview: "/known/images/blogs/oppenheimer-card.webp",
  },
  {
    n: "03",
    title: "Power, Politics & Emotion",
    href: "#exhibition",
    desc: "Fine art, symbolic storytelling, and exhibition pieces.",
    label: "IB Visual Arts Exhibition",
    preview: "/known/images/Exhibition/love-chaos.webp",
  },
  {
    n: "04",
    title: "Client Design",
    href: "#clients",
    desc: "Brand assets, print design, campaign visuals, and layout systems.",
    label: "Plane · Kalinga",
    preview: "/known/images/client/plane-pager-1.webp",
  },
  {
    n: "05",
    title: "Digital Worlds",
    href: "#worlds",
    desc: "Concept art, environments, photography, and visual experiments.",
    label: "Photography & concept art",
    preview: "/known/images/digital/concept-3.webp",
  },
  {
    n: "06",
    title: "Technical Projects",
    href: "#technical",
    desc: "3D modelling, product thinking, and human-centred design.",
    label: "Design Technology IA",
    preview: "/known/images/dt/1.webp",
  },
]

export type Discipline = { n: string; title: string; sub: string }

export const disciplines: Discipline[] = [
  { n: "01", title: "Painting", sub: "Acrylics on Canvas" },
  { n: "02", title: "Digital Art", sub: "Illustration & Concept" },
  { n: "03", title: "Sculpture", sub: "Clay & Mixed Media" },
  { n: "04", title: "Poster Design", sub: "Editorial & Brand" },
  { n: "05", title: "Photography", sub: "Architecture & Portrait" },
  { n: "06", title: "3D Modelling", sub: "Product & Concept" },
  { n: "07", title: "Character Design", sub: "Manga & Comics" },
  { n: "08", title: "Graphic Design", sub: "Branding & Marketing" },
]

export const dossier = {
  studio: [
    "Multimedia Design",
    "Digital Art",
    "UI Design",
    "Illustration",
    "3D & Motion — basic",
    "Video Editing — basic",
  ],
  soft: ["Team Work", "Time Management", "Adaptability", "Logical Reasoning", "Creative"],
  languages: [
    { name: "English", level: "Fluent" },
    { name: "Telugu", level: "Fluent" },
    { name: "Hindi", level: "Intermediate" },
    { name: "Spanish", level: "Basic" },
    { name: "French", level: "Basic" },
  ],
}

export type EducationEntry = {
  level: string
  school: string
  place: string
  achievements?: string[]
  current?: boolean
}

export const education: EducationEntry[] = [
  { level: "LKG", school: "KIIT International School", place: "India" },
  { level: "UKG", school: "GEMS Winchester School, Abu Dhabi", place: "Abu Dhabi" },
  { level: "Grades 1 & 2", school: "Parco di Veio Comprehensive School", place: "Rome" },
  {
    level: "Grades 3 to 7",
    school: "The International School of Penang (Uplands)",
    place: "Malaysia",
    achievements: [
      "Solo dance performance as 'Earth' in \"The Elements of Earth\".",
      "Football — midfield and left-wing defender, represented the school at FOBISIA twice.",
      "Swimming team — 5 Gold and 3 Silver medals at the Grade 7 Swimming Gala.",
      "Grade 7 Debate Club member.",
    ],
  },
  { level: "Grades 8 & 9 · MYP", school: "International School Dhaka (ISD)", place: "Bangladesh" },
  {
    level: "Grades 10 MYP & 11 IBDP",
    school: "Miras International School, Almaty",
    place: "Kazakhstan",
    achievements: [
      "Student Council member, Head of Arts Club, and Homeroom Leader.",
      "80th Victory Day Essay Competition — winner.",
      "Swimming competition — 1 Gold Medal.",
    ],
  },
  {
    level: "Grade 12 · IBDP",
    school: "Indus International School Bangalore (IISB)",
    place: "India",
    achievements: [
      "Performed at Teacher's Day, Children's Day and Indus Day.",
      "Sports Day — 100M: 3rd place (Bronze) · 4-Person Relay: 2nd place (Silver).",
      "Higher Level: English Language & Literature, Visual Arts, History.",
    ],
  },
  {
    level: "B.Des · Visual Communication",
    school: "Jagran Lakecity University",
    place: "Bhopal, India · 2026 to 2030",
    current: true,
  },
]

export const globalRoute = [
  "Dubai",
  "Italy (Rome)",
  "Belgium",
  "Switzerland",
  "Barcelona",
  "Malaysia (Penang, Kuala Lumpur)",
  "Bangladesh (Dhaka)",
  "Singapore",
  "Cambodia",
  "Kazakhstan (Almaty)",
  "China (Beijing)",
]

export type LinkedinPost = {
  slug: string
  tag: string
  date: string
  title: string
  excerpt: string
  body: string[]
  hashtags?: string[]
  postUrl: string
  cover: { src: string; alt: string; position?: string }
  gallery: { src: string; width: number; height: number; alt: string }[]
}

export const linkedinPosts: LinkedinPost[] = [
  {
    slug: "leher-best-performer",
    tag: "Award",
    date: "Nov 2026",
    title: "Best Performer – Male at Leher",
    excerpt:
      "Some experiences turn out to be far bigger than you initially imagine, and Leher was certainly one of them.",
    body: [
      "Some experiences turn out to be far bigger than you initially imagine, and Leher was certainly one of them.",
      "I'm incredibly happy to share that I was awarded Best Performer – Male at Leher, Jagran Lakecity University's Garba celebration, where I had the opportunity to portray Lord Krishna.",
      "I've been involved in theatre, dance, and drama since Grade 2, meaning I've been performing for the past 10 years of my life, but surprisingly, this was my first time ever performing Garba. When I was initially selected for the role of Krishna, I had very little idea of what I was stepping into, or just how big an event Leher would turn out to be. What followed was around 3–4 consecutive days of intensive practice, learning, rehearsing, and getting into character.",
      "Going from having practically no experience with Garba to performing on a university-wide platform and receiving this recognition was something I genuinely hadn't anticipated.",
      "What made the experience particularly special was getting to explore something outside my usual comfort zone while drawing on years of experience in theatre and performance. It reminded me that sometimes, the best opportunities come when you simply say yes to something unfamiliar.",
      "A huge thank you to everyone who trusted me with the role, guided us throughout the rehearsals, and made this experience possible. And to the entire team behind Leher, for putting together such a wonderful celebration.",
      "My first Garba, my first time playing Krishna, and an award I certainly wasn't expecting. One for the memories.",
    ],
    hashtags: [
      "#Leher",
      "#JagranLakecityUniversity",
      "#Garba",
      "#PerformingArts",
      "#Theatre",
      "#Dance",
      "#BestPerformer",
    ],
    postUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7530633915980468224/",
    cover: {
      src: "/known/images/linkedin/leher-1.webp",
      alt: "On stage at Leher, dressed as Lord Krishna, receiving the Best Performer award beside faculty and organisers",
      position: "50% 30%",
    },
    gallery: [
      {
        src: "/known/images/linkedin/leher-1.webp",
        width: 1080,
        height: 720,
        alt: "On stage at Leher, dressed as Lord Krishna, receiving the Best Performer award beside faculty and organisers",
      },
      {
        src: "/known/images/linkedin/leher-2.webp",
        width: 960,
        height: 1280,
        alt: "A hand holding the Leher 2026 Best Performer – Male trophy up against the stage backdrop",
      },
      {
        src: "/known/images/linkedin/leher-3.webp",
        width: 720,
        height: 1280,
        alt: "Performing as Krishna on stage under a canopy of bright fabric at Leher",
      },
      {
        src: "/known/images/linkedin/leher-4.webp",
        width: 960,
        height: 1280,
        alt: "The Leher grounds at dusk, seen through strips of colourful fabric overhead",
      },
    ],
  },
  {
    slug: "class-representative-investiture",
    tag: "Leadership",
    date: "Nov 2026",
    title: "Class Representative Investiture",
    excerpt:
      "Some responsibilities come with a title, but the real meaning lies in what you choose to do with them.",
    body: [
      "Some responsibilities come with a title, but the real meaning lies in what you choose to do with them.",
      "On Wednesday, 18 November 2026, I had the opportunity to be part of the Class Representative Investiture Ceremony at Jagran Lakecity University, where I was formally invested as the Class Representative for FFDA (Batch 2026–27).",
      "Receiving the CR badge was a small but meaningful moment for me. More than just a recognition, I see it as a responsibility to represent my classmates, be a bridge between students and faculty, and contribute towards making our collective experience better.",
      "Having always believed that some of the best learning happens beyond the classroom, I'm looking forward to taking on this role, listening to different perspectives, working alongside my peers, and making the most of the opportunities that come with it.",
      "A special thank you to my Dean, Manika Walia Ma'am and HOD, Md Shahroz Alam Sir, for their trust, encouragement, and continued guidance. I'm grateful for the opportunity and the confidence placed in me.",
      "Here's to new responsibilities, meaningful experiences, and everything that lies ahead.",
    ],
    hashtags: [
      "#JagranLakecityUniversity",
      "#FFDA",
      "#StudentLeadership",
      "#ClassRepresentative",
      "#Leadership",
    ],
    postUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7530615337222897665/",
    cover: {
      src: "/known/images/linkedin/cr-2.webp",
      alt: "Receiving the Class Representative badge on stage at Jagran Lakecity University",
      position: "50% 28%",
    },
    gallery: [
      {
        src: "/known/images/linkedin/cr-1.webp",
        width: 780,
        height: 1040,
        alt: "Standing on stage at the Class Representative Investiture Ceremony with two faculty members",
      },
      {
        src: "/known/images/linkedin/cr-2.webp",
        width: 960,
        height: 1280,
        alt: "Receiving the Class Representative badge on stage at Jagran Lakecity University",
      },
      {
        src: "/known/images/linkedin/cr-3.webp",
        width: 961,
        height: 1280,
        alt: "Close-up of the JLU Class Representative badge pinned to a black blazer",
      },
    ],
  },
  {
    slug: "graduation-iisb-2026",
    tag: "Milestone",
    date: "Mar 2026",
    title: "Graduation — IISB, Class of 2026",
    excerpt:
      "On March 23rd, after 12 incredible years of pursuing my education around the world, I proudly graduated from Indus International School Bangalore (IISB).",
    body: [
      "On March 23rd, after 12 incredible years of pursuing my education around the world, I proudly graduated from Indus International School Bangalore (IISB).",
      "Though I spent just one year at IISB, it quickly became a second home. I found a remarkably supportive community and made memories that will last a lifetime. Before this, I spent Grades 10 and 11 at Miras International School, Almaty, where I built equally profound bonds with my teachers and peers. I feel incredibly honored to be a part of the graduating classes of both IISB and Miras this year.",
      "Looking back, this 12-year nomadic journey felt quite overwhelming at times. Yet, as this chapter closes, I find myself really missing the very experiences that once felt heavy. Success is not a destination, success is a journey, there are no full stops in a learning journey, only commas.",
      "A massive thank you to everyone who has supported me along the way, and a special shoutout to the incredible institutions that shaped my journey:",
      "KIIT International School LKG – India\nGEMS Winchester School, Abu Dhabi UKG – Abu Dhabi\nParco di Veio Comprehensive School Grades 1 & 2 – Rome\nThe International School of Penang (Uplands) Grades 3 to 7 – Malaysia\nInternational School Dhaka (ISD) Grades 8 & 9 MYP – Bangladesh\nMiras International School, Almaty Grades 10 MYP & 11 IBDP – Kazakhstan\nIndus International School Bangalore (IISB) Grade 12 IBDP – India",
      "I am forever grateful to the many people who have been part of this adventure.",
      "Before I end this post, I'd like to thank everyone who has shown me unwavering support throughout this journey. I'm forever grateful, and thank you all for all the support and love shown throughout my years!",
    ],
    postUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7466898716843753472/",
    cover: {
      src: "/known/images/linkedin/graduation-2.webp",
      alt: "Holding a graduation scroll beside a teacher at the IISB graduation ceremony",
      position: "50% 45%",
    },
    gallery: [
      {
        src: "/known/images/linkedin/graduation-1.webp",
        width: 800,
        height: 450,
        alt: "Graduates in caps and gowns seated in rows at the IISB graduation ceremony",
      },
      {
        src: "/known/images/linkedin/graduation-2.webp",
        width: 800,
        height: 458,
        alt: "Holding a graduation scroll beside a teacher at the IISB graduation ceremony",
      },
      {
        src: "/known/images/linkedin/graduation-3.webp",
        width: 800,
        height: 428,
        alt: "On stage in cap and gown during the graduation ceremony",
      },
      {
        src: "/known/images/linkedin/graduation-4.webp",
        width: 800,
        height: 600,
        alt: "Graduates and faculty gathered on stage with balloons at the graduation ceremony",
      },
      {
        src: "/known/images/linkedin/graduation-5.webp",
        width: 800,
        height: 600,
        alt: "Graduating class lined up on stage in caps and gowns",
      },
    ],
  },
]

export type Honour = { year: string; title: string; detail: string; category: string }

export const honours: Honour[] = [
  {
    year: "2025 — 26",
    title: "International Baccalaureate Diploma Programme",
    detail: "IBDP graduate — Higher Level Visual Arts, English Language & Literature, History.",
    category: "Academics",
  },
  {
    year: "2025 — 26",
    title: "\"Power, Politics & Emotion\" — IB Visual Arts Exhibition",
    detail:
      "Nine curated pieces across acrylic, graphite, sculpture, digital and mixed media — eighteen months in the studio.",
    category: "Exhibition",
  },
  {
    year: "2025 — 26",
    title: "Sports Day — 100M & 4-Person Relay",
    detail: "100M — 3rd Place (Bronze Medal) · 100M 4-Person Relay — 2nd Place (Silver Medal).",
    category: "Athletics",
  },
  {
    year: "2025 — 26",
    title: "Stage — Teacher's Day, Children's Day & Indus Day",
    detail: "Performed at Indus Day, the school's prestigious annual event, and other school showcases.",
    category: "Performing Arts",
  },
  {
    year: "2023 — 25",
    title: "80th Victory Day Essay Competition",
    detail: "Winner — Miras International School, Almaty.",
    category: "Writing",
  },
  {
    year: "2023 — 25",
    title: "Swimming Competition",
    detail: "Winner — 1 Gold Medal.",
    category: "Athletics",
  },
  {
    year: "2023 — 25",
    title: "Head of Arts Club · Student Council · Homeroom Leader",
    detail: "Led the arts club, served on the student council and led a homeroom at Miras International School.",
    category: "Leadership",
  },
  {
    year: "2023",
    title: "Model United Nations Training & Debate Team",
    detail: "Completed MUN training and joined the debate team at The Aga Khan Academy, Hyderabad.",
    category: "Debate",
  },
  {
    year: "2016 — 21",
    title: "Grade 7 Swimming Gala",
    detail: "Won 5 Gold and 3 Silver medals with the school swimming team.",
    category: "Athletics",
  },
  {
    year: "2016 — 21",
    title: "FOBISIA Football",
    detail: "Midfield and left-wing defender — represented the school at FOBISIA twice.",
    category: "Athletics",
  },
]

export type Experience = {
  period: string
  status?: string
  role: string
  org: string
  desc: string
  tags: string[]
  href?: string
  hrefLabel?: string
  current?: boolean
}

export const experience: Experience[] = [
  {
    period: "2026 — Present",
    status: "Ongoing",
    role: "Founder",
    org: "Vara — Creative Productivity Workspace",
    desc: "Founded and built Vara, a SaaS workspace for documents, canvas-based thinking, design workflows, and creative organisation. The product combines multiple work tools into one focused creative environment for students, educators, designers, and artists.",
    tags: ["Founder", "Product Design", "SaaS", "UX Direction"],
    href: site.links.vara,
    hrefLabel: "Open Vara",
    current: true,
  },
  {
    period: "2026",
    status: "Ended Role",
    role: "Graphic Designer",
    org: "Team Pumpkin — Digital Marketing Agency",
    desc: "Designed visual content for digital marketing campaigns in a fast-paced agency setting, creating social media graphics, marketing collateral, and brand-facing visual assets for campaign communication.",
    tags: ["Brand Design", "Social Media", "Marketing Assets", "Digital Campaigns", "Typography"],
  },
  {
    period: "2025",
    status: "Internship",
    role: "Graphic Design Intern",
    org: "Kalinga TV, Odisha",
    desc: "Interned at Odisha's biggest news and media channel. Designed posters and marketing materials while gaining hands-on experience in photo editing, retouching, and 3D modelling.",
    tags: ["Poster Design", "Photo Retouching", "3D Modelling", "Media & News"],
  },
  {
    period: "2025",
    status: "Internship",
    role: "Community Ambassador Intern",
    org: "Imarticus School of Business",
    desc: "Worked as a community ambassador intern, supporting outreach, student engagement, and campus-facing communication while building experience in education marketing and community growth.",
    tags: ["Community", "Outreach", "Student Engagement", "Communication"],
  },
  {
    period: "2025 — 26",
    status: "Tutor",
    role: "Design Technology Tutor",
    org: "IB Diploma Programme",
    desc: "Helped IBDP students develop Design & Technology projects, reports, and revise topics.",
    tags: ["Teaching", "Design Technology", "Mentoring"],
  },
  {
    period: "2023 — 25",
    status: "Student Council",
    role: "Head of Arts",
    org: "MIRAS Student Council",
    desc: "Led the arts department within the student council, collaborated with diverse students, ran multiple events, and developed customized creative concepts throughout the school year.",
    tags: ["Leadership", "Event Management", "Creative Direction"],
  },
]

export type GalleryItem = {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export const exhibition = {
  title: "Power, Politics & Emotion",
  meta: [
    { label: "Year", value: "2025 — 2026" },
    { label: "Type", value: "IB Visual Arts Exhibition" },
    { label: "Venue", value: "Indus International School" },
  ],
  paragraphs: [
    "A multi-media exhibition exploring the raw intersections of political power, human emotion, and societal tension. The body of work spans graphite drawings, acrylic paintings on canvas, digital art, sculptural forms, and mixed-media installations — each piece serving as a confrontation, a question, or a declaration.",
    "Developed as the capstone of my IB Visual Arts programme, the collection challenges viewers to examine the masks we wear and the invisible systems that govern us. Through recurring motifs — like the strategic hierarchy of chess pieces and the cyclical absurdity of a clown carousel — the work transforms abstract concepts into visceral, emotional landscapes. It is an invitation to look beyond the surface and engage with the chaotic beauty of the human condition.",
  ],
  stats: [
    { value: "09", label: "Curated Pieces" },
    { value: "18", label: "Months in Studio" },
    { value: "∞", label: "Mediums Explored" },
  ],
  gallery: [
    {
      src: "/known/images/Exhibition/chess-queen.webp",
      alt: "Acrylic painting of a red-haired chess queen reaching across a tilted chessboard, with a cat and chess pieces",
      caption: "Acrylic on Canvas",
      width: 994,
      height: 1500,
    },
    {
      src: "/known/images/Exhibition/train.webp",
      alt: "Acrylic painting of a young man seated on a train berth, with the rupee symbol and two figures visible outside the window",
      caption: "Acrylic on Canvas",
      width: 1002,
      height: 1500,
    },
    {
      src: "/known/images/Exhibition/snake-chess.webp",
      alt: "Acrylic painting of a green serpent coiled around chess pieces on a chequered board",
      caption: "Acrylic on Canvas",
      width: 986,
      height: 1500,
    },
    {
      src: "/known/images/Exhibition/clown.webp",
      alt: "Acrylic painting of a jester-clown carousel figure spinning on a pole against a black ground",
      caption: "Acrylic on Canvas",
      width: 982,
      height: 1500,
    },
    {
      src: "/known/images/Exhibition/gods.webp",
      alt: "Grayscale painting of a monumental seated figure seen from below by a lone traveller",
      caption: "Gods",
      width: 1500,
      height: 1124,
    },
    {
      src: "/known/images/Exhibition/love-chaos.webp",
      alt: "Typography installation reading Love Chaos in orange, behind a classical sculptural figure",
      caption: "Installation / Digital",
      width: 1500,
      height: 843,
    },
  ] satisfies GalleryItem[],
}

export const clients: GalleryItem[] = [
  {
    src: "/known/images/client/plane-pager-1.webp",
    alt: "Marketing pager design for Plane — bold typography and clean layout",
    caption: "Marketing Pager — I",
    width: 1149,
    height: 1600,
  },
  {
    src: "/known/images/client/plane-pager-2.webp",
    alt: "Second marketing pager design for Plane — refined visual hierarchy and product imagery",
    caption: "Marketing Pager — II",
    width: 1149,
    height: 1600,
  },
  {
    src: "/known/images/client/kalinga-ad.webp",
    alt: "Print advertisement for Kalinga — striking visuals with concise copy",
    caption: "Print Advertisement",
    width: 1131,
    height: 1600,
  },
]

export const clientNotes = [
  { org: "Plane", desc: "A marketing brochure / pager design for Plane, combining bold typography with clean layout to communicate brand value propositions effectively." },
  { org: "Plane", desc: "A second marketing collateral piece for Plane, featuring a refined visual hierarchy and product-focused imagery to drive audience engagement." },
  { org: "Kalinga Ads", desc: "A print advertisement designed for Kalinga, using striking visuals and concise copy to capture attention across regional media publications." },
]

export type Poster = {
  src: string
  alt: string
  width: number
  height: number
  title: string
  kind: string
  desc: string
}

export const posters: Poster[] = [
  {
    src: "/known/images/posters/movie/nuremberg.webp",
    alt: "Nuremberg film poster — grainy courtroom figures above the title, with the line 'Justice was on trial'",
    width: 1080,
    height: 1350,
    title: "Nuremberg",
    kind: "Historical drama poster",
    desc: "A dark courtroom composition focused on justice, guilt, and moral consequence.",
  },
  {
    src: "/known/images/posters/movie/oppenheimer.webp",
    alt: "Oppenheimer editorial poster study in heat and fallout tones",
    width: 1080,
    height: 1350,
    title: "Oppenheimer",
    kind: "Editorial poster study",
    desc: "A heat-driven visual study built around scale, fallout, and historical responsibility.",
  },
  {
    src: "/known/images/posters/movie/se7en.webp",
    alt: "Se7en thriller poster reinterpretation with tense vertical typography and grain",
    width: 1200,
    height: 1350,
    title: "Se7en",
    kind: "Thriller reinterpretation",
    desc: "A tense typographic poster using vertical pressure, grain, and crime-thriller unease.",
  },
  {
    src: "/known/images/posters/movie/obsession.webp",
    alt: "Obsession horror campaign poster with flowers and halftone texture",
    width: 1080,
    height: 1350,
    title: "Obsession",
    kind: "Horror campaign concept",
    desc: "A bold horror layout using flowers, halftone texture, and suffocating romance.",
  },
  {
    src: "/known/images/posters/movie/hokum.webp",
    alt: "Hokum psychological poster concept in low light with ritual objects",
    width: 1200,
    height: 1350,
    title: "Hokum",
    kind: "Psychological poster concept",
    desc: "A low-light poster built around ritual objects, dread, and unsettling symmetry.",
  },
  {
    src: "/known/images/posters/movie/joker.webp",
    alt: "Joker stylised film poster study with distorted performance and red-accent typography",
    width: 1200,
    height: 1350,
    title: "Joker",
    kind: "Stylised film poster study",
    desc: "A graphic reinterpretation built on performance, distortion, and red-accent typography.",
  },
]

export const photography: GalleryItem[] = [
  {
    src: "/known/images/Photography/photo-1.webp",
    alt: "Photography — urban and architecture study",
    caption: "Photography — Urban / Architecture",
    width: 1125,
    height: 1500,
  },
  {
    src: "/known/images/Photography/photo-2.webp",
    alt: "Photography — portrait study",
    caption: "Photography — Portrait",
    width: 1125,
    height: 1500,
  },
  {
    src: "/known/images/Photography/photo-3.webp",
    alt: "Photography — conceptual study",
    caption: "Photography — Conceptual",
    width: 1125,
    height: 1500,
  },
]

export const digitalWorlds: GalleryItem[] = [
  {
    src: "/known/images/digital/concept-1.webp",
    alt: "Environment concept art painted in Procreate",
    caption: "Environment Concept Art — Procreate",
    width: 1500,
    height: 782,
  },
  {
    src: "/known/images/digital/concept-2.webp",
    alt: "Second environment concept art study painted in Procreate",
    caption: "Environment Concept Art — Procreate",
    width: 1500,
    height: 627,
  },
  {
    src: "/known/images/digital/concept-3.webp",
    alt: "Additional digital artwork",
    caption: "Additional Digital Work",
    width: 1500,
    height: 719,
  },
]

export type Article = {
  title: string
  desc: string
  read: string
  href: string
  image: string
  alt: string
  width: number
  height: number
}

export const articles: Article[] = [
  {
    title: "Nuremburg (2025): Can Justice Exist After Atrocity?",
    desc: "A film essay on justice, accountability, and the uncomfortable moral questions left behind by atrocity.",
    read: "Medium / 4 min read",
    href: "https://adixmp.medium.com/nuremburg-2025-can-justice-exist-after-atrocity-59c856ae27ac",
    image: "/known/images/blogs/nuremberg-card.webp",
    alt: "Cover card for the Medium essay on Nuremburg",
    width: 890,
    height: 1582,
  },
  {
    title: "Oppenheimer (2023): The Film That Made Me Reconsider Everything I Thought I Knew",
    desc: "A reflection on historical responsibility, scientific power, and why Nolan's film is stronger than its mythology.",
    read: "Medium / 4 min read",
    href: "https://adixmp.medium.com/oppenheimer-2023-the-film-that-made-me-reconsider-everything-i-thought-i-knew-3b06d92af1cd",
    image: "/known/images/blogs/oppenheimer-card.webp",
    alt: "Cover card for the Medium essay on Oppenheimer",
    width: 890,
    height: 1582,
  },
  {
    title: "Obsession (2025): The Horror Film That Would Make You Glad You're Single",
    desc: "A horror review focused on dread, atmosphere, and why the film's discomfort works far better than cheap shock tactics.",
    read: "Medium / 3 min read",
    href: "https://medium.com/@adixmp/obsession-2025-the-horror-film-that-would-make-you-glad-youre-single-ae1094168368",
    image: "/known/images/blogs/obsession-card.webp",
    alt: "Cover card for the Medium review of Obsession",
    width: 890,
    height: 1582,
  },
]

export const technical = {
  eyebrow: "DT Internal Assessment",
  title: "Rehabilitation Exoskeleton Design",
  desc: "A comprehensive Design Technology Internal Assessment exploring the engineering and human-centred design of a wearable rehabilitation exoskeleton. The project spans user research, ergonomic analysis, orthographic projections, and full 3D modelling — bridging art and engineering.",
  meta: [
    { label: "Subject", value: "Design Technology SL" },
    { label: "Type", value: "Internal Assessment" },
    { label: "Methods", value: "3D CAD Modelling" },
    { label: "Output", value: "Ortho. Projections" },
    { label: "Focus Areas", value: "Ergonomics / Biomechanics / Human-Centred Design" },
  ],
  images: [
    { src: "/known/images/dt/1.webp", alt: "Rehabilitation exoskeleton — 3D CAD model, view one", caption: "Fig. 01 — CAD model", width: 1400, height: 763 },
    { src: "/known/images/dt/2.webp", alt: "Rehabilitation exoskeleton — 3D CAD model, view two", caption: "Fig. 02 — CAD model", width: 1400, height: 715 },
    { src: "/known/images/dt/3.webp", alt: "Rehabilitation exoskeleton — orthographic projection sheet", caption: "Fig. 03 — Orthographic projection", width: 1400, height: 763 },
  ] satisfies GalleryItem[],
}

export const postcards: GalleryItem[] = [
  { src: "/known/images/travel/1.webp", width: 720, height: 509, alt: "Sitting on a harbour promenade with moored yachts behind", caption: "Postcard 01" },
  { src: "/known/images/travel/2.webp", width: 720, height: 977, alt: "Graduation day — cap and gown with a diploma and artwork in hand", caption: "Postcard 02" },
  { src: "/known/images/travel/3.webp", width: 705, height: 1200, alt: "Standing in the nave of a gothic cathedral", caption: "Postcard 03" },
  { src: "/known/images/travel/4.webp", width: 720, height: 923, alt: "Standing on the lawn in front of the Pisa Baptistery, Italy", caption: "Postcard 04" },
  { src: "/known/images/travel/6.webp", width: 900, height: 1200, alt: "Angkor Wat at sunrise, Cambodia", caption: "Postcard 05" },
  { src: "/known/images/travel/7.webp", width: 900, height: 1200, alt: "Sitting on a bench with an acoustic guitar", caption: "Postcard 06" },
  { src: "/known/images/travel/8.webp", width: 1024, height: 768, alt: "Standing with monks on temple steps in China, holding a certificate", caption: "Postcard 07" },
  { src: "/known/images/travel/9.webp", width: 1200, height: 900, alt: "At the Temple of Heaven, Beijing, China", caption: "Postcard 08" },
  { src: "/known/images/travel/10.webp", width: 1200, height: 900, alt: "A lantern-lit gate at night", caption: "Postcard 09" },
  { src: "/known/images/travel/11.webp", width: 1200, height: 900, alt: "Snowy city square with a lit colonnade at night", caption: "Postcard 10" },
  { src: "/known/images/travel/12.webp", width: 900, height: 1200, alt: "Hillside selfie above a green park, headphones around the neck", caption: "Postcard 11" },
  { src: "/known/images/travel/13.webp", width: 1200, height: 864, alt: "Wide city square with fountains and a colonnaded building", caption: "Postcard 12" },
  { src: "/known/images/travel/14.webp", width: 1200, height: 900, alt: "Surrounded by acoustic guitars in a music shop", caption: "Postcard 13" },
  { src: "/known/images/travel/15.webp", width: 900, height: 1200, alt: "Charminar lit up at night, Hyderabad", caption: "Postcard 14" },
  { src: "/known/images/travel/16.webp", width: 1200, height: 1200, alt: "A cardboard architectural model of a coastal resort", caption: "Postcard 15" },
  { src: "/known/images/travel/17.webp", width: 900, height: 1200, alt: "On a rock summit with arms wide under an overcast sky", caption: "Postcard 16" },
  { src: "/known/images/travel/18.webp", width: 739, height: 1144, alt: "In the snow on a mountainside, smiling", caption: "Postcard 17" },
  { src: "/known/images/travel/19.webp", width: 722, height: 841, alt: "A waterfall in a forest", caption: "Postcard 18" },
  { src: "/known/images/travel/20.webp", width: 1024, height: 768, alt: "Standing in scaffolding with work gloves on", caption: "Postcard 19" },
  { src: "/known/images/travel/5.webp", width: 1200, height: 900, alt: "Typographic artwork reading Love Chaos in orange", caption: "Postcard 20" },
]

export const totalReels = 15
