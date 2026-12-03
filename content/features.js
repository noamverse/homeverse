// Set 'published: true' to make a feature appear on the live Featured page.
// Set 'published: false' (or omit) to keep it as a draft.

// ── OPTIONAL FIELDS (any subset may be added to any entry) ───────────────────
// These fields are supported by the Family modal and render with graceful
// fallbacks — existing entries without them display cleanly.
//
//   company:    ""          Display name of the person's company
//   companyUrl: ""          URL for the company link in the modal
//   superpower:       ""          One-line descriptor of their defining gift/craft
//   location:   ""          City or region
//   socials: {
//     instagram: "",        Full URL (e.g. "https://instagram.com/handle")
//     linkedin:  "",
//     x:         "",
//     website:   "",
//   }
//
// Fields made optional (existing entries work without them):
//   body, excerpt, pullQuote, readTime, byline, category
// A lightweight entry needs only: slug, type, name, heroImage, published: true

export const features = [

  // ── FOUNDER SPOTLIGHT ────────────────────────────────────────────────────────
  {
  slug: "noam-rahmian",
  type: "founder",
  status: "standard",
  published: true,
  name: "Noam Rahmian",
  title: "Founder & Chairman, HOME",
  publishedDate: "2026-06-25",
  readTime: "7 min read",
  category: "ORCHESTRATOR",
  excerpt: "Noam’s Superpower: Latent-potential conversion. Walking into an undervalued asset, a stagnant organization, or an overlooked opportunity, identifying dormant value trapped inside, uncovering the structural friction holding it back, and redesigning the architecture so that potential finally erupts.",
  pullQuote: "'Life is a family, not a marketplace.'",
  heroImage: "/images/features/noam-polinger-headshot.png",
  heroImageWide: "/images/features/noam-polinger.png",
  company: "HOME",
  companyUrl: "https://www.homeverse.family/",
  superpower: "Making the invisible visible. Translating hidden potential into language, structure, belonging, and momentum that people can resonate with.",
  location: "Headquartered in Tampa, Florida",
  socials: {
    instagram: "https://www.instagram.com/noamverse/",
    linkedin: "linkedin.com/in/noamrahmian",
    threads: "https://www.threads.com/@noamverse",
  },
  body: [],
},


  // ── FOUNDER ROWS ─────────────────────────────────────────────────────────────
  {
  slug: "jose-virella",
  type: "founder",
  status: "standard",
  published: true,
  name: "Jose Virella",
  title: "Founder, Samson Videography",
  publishedDate: "2026-04-29",
  readTime: "6 min read",
  category: "STORYTELLER",
  excerpt: "Jose's Superpower: The ability to see and bring to life the story within any human being.",
  pullQuote: "'I'm a steward, building with what I've been trusted with.'",
  heroImage: "/images/features/jose-virella-headshot.png",
  heroImageWide: "/images/features/jose-feature.png",
  company:    "Samson Videography",          
  companyUrl: "https://samsonvideography.com/",          
  superpower: "The ability to see and bring to life the story within any human being.",         
  location:   "Headquartered in Tampa, Florida",          
socials: {
     instagram: "https://www.instagram.com/joselvirella/",        
     linkedin:  "https://www.linkedin.com/in/jose-l-virella-1b46a436a/",
   },
  body: [],
},
  
    {
  slug: "jade-rouby",
  type: "founder",
  status: "standard",
  published: true,
  name: "Jade Rouby",
  title: "Founder & CEO, Feroce AI ",
  publishedDate: "2026-05-12",
  readTime: "6 min read",
  category: "INNOVATOR",
  excerpt: "Jade’s Superpower: The ability to think beyond, to envision and imagine what is possible and pull that out of others.",
  pullQuote: "'I'm not careful. I have an absolute, measured conviction that this mission is mine. Not because I chose it — because it chose me.'",
  heroImage: "/images/features/jade-rouby.png",
  heroImageWide: "/images/features/jade-rouby-feature.png",
  company:    "Feroce AI",          
  companyUrl: "https://app.feroceai.com/",          
  superpower: "The ability to think beyond, to envision, and imagine what is possible and pull that out of others.",         
  location:   "Headquartered in San Francisco, CA",          
socials: {
     instagram: "https://www.instagram.com/jaderouby/",        
     linkedin:  "https://www.linkedin.com/in/jade-rouby-podcast-ceo",
   },
  body: [],
},

  {
  slug: "cleandy-gomez",
  type: "founder",
  status: "standard",
  published: true,
  name: "Cleandy Gomez",
  title: "Principal, Pomodoro Capital",
  publishedDate: "2026-06-24",
  readTime: "5 min read",
  category: "BUILDER",
  excerpt: "Cleandy’s Superpower: Hyper speed and efficiency.",
  pullQuote: "'Strong opinions, loosely held.'",
  heroImage: "/images/features/cleandy-gomez.png",
  heroImageWide: "/images/features/cleandy-gomez-feature.png",
  company: "Pomodoro Capital Group",
  companyUrl: "https://pomodorocapitalgroup.com/",
  superpower: "Hyper speed and efficiency across all facets of business and life.",
  location: "Headquartered in Tampa, Florida",
  socials: {
    instagram: "https://www.instagram.com/cleandyg/",
    linkedin: "https://www.linkedin.com/in/cleandy-gomez-84676b129/",
  },
  body: [],
},

  {
  slug: "mark-lebrun",
  type: "founder",
  status: "standard",
  published: true,
  name: "Mark Lebrun",
  title: "Founder, Rally",
  publishedDate: "2026-06-24",
  readTime: "5 min read",
  category: "STEWARD",
  excerpt: "Mark’s Superpower: Unburying brilliance.",
  pullQuote: "'Trust in the Lord with all your heart, and lean not on your own understanding. In all your ways acknowledge Him and He shall direct your path. -Proverbs 3:5-6'",
  heroImage: "/images/features/mark-lebrun.png.jpg",
  heroImageWide: "/images/features/mark-lebrun-feature.png.jpg",
  company: "Rally Initiative",
  companyUrl: "https://marklebrun.com/",
  superpower: "Unburying brilliance. The ability to see potential in people, brands, and organizations that they themselves haven't recognized yet.",
  location: "Headquartered in Tampa, Florida",
  socials: {
    instagram: "https://www.instagram.com/itsmarklebrun/",
    linkedin: "https://www.linkedin.com/in/marklebrun/",
  },
  body: [],
},
  
  // ── COMPANY SPOTLIGHT ────────────────────────────────────────────────────────
  {
    slug: "placeholder-company-spotlight",
    type: "company",
    status: "featured",
    published: false,
    name: "[Company Name]",
    title: "[Sector] · [Tagline]",
    publishedDate: "2026-04-20",
    readTime: "7 min read",
    category: "COMPANY SPOTLIGHT",
    byline: "Profile by Noam Polinger",
    excerpt:
      "[Opening paragraph of the feature — what this company is building, why it stands apart, and why HOME is amplifying it now. Editorial tone, not promotional.]",
    pullQuote:
      "[A short resonant line that captures the company's relational signature.]",
    heroImage: "/images/features/placeholder.jpg",
    body: [
      "This is a placeholder for the first paragraph of the company feature. The editorial voice here is warm and discerning — a portrait that explains not just what a company does, but why it matters.",
      "A second paragraph would explore the founding moment: the gap they saw, the assumption they refused to make, the bet they placed on people over process.",
      "The third paragraph would look at traction — not as metrics, but as evidence of resonance. Who came first? Why did they stay?",
      "A closing paragraph would situate the company inside a larger shift — the move from transactional to relational, from extractive to generative.",
    ],
  },

  // ── COMPANY ROWS ─────────────────────────────────────────────────────────────
  {
    slug: "placeholder-company-one",
    type: "company",
    status: "standard",
    published: false,
    name: "[Company Name]",
    title: "[Sector] · [Tagline]",
    publishedDate: "2026-04-14",
    readTime: "5 min read",
    category: "COMPANY SPOTLIGHT",
    byline: "Profile by Noam Polinger",
    excerpt:
      "[One-line description of the company and what makes it worth knowing.]",
    pullQuote: "[A resonant one-line quote about this company.]",
    heroImage: "/images/features/placeholder.jpg",
    body: [
      "Placeholder first paragraph for this company feature. A quiet company doing something important.",
      "A second paragraph about their model: not just how they make money, but how they make sense.",
      "A closing paragraph with an image that sticks.",
    ],
  },
  {
    slug: "placeholder-company-two",
    type: "company",
    status: "standard",
    published: false,
    name: "[Company Name]",
    title: "[Sector] · [Tagline]",
    publishedDate: "2026-04-08",
    readTime: "6 min read",
    category: "IN CONVERSATION",
    byline: "Profile by Noam Polinger",
    excerpt:
      "[One-line description of the company and what makes it worth knowing.]",
    pullQuote: "[A resonant one-line quote about this company.]",
    heroImage: "/images/features/placeholder.jpg",
    body: [
      "Placeholder first paragraph for this company feature. A conversation with the founders about the thing they almost didn't build.",
      "A second paragraph where the company's theory of belonging becomes clear.",
      "A closing paragraph that earns the reader's attention rather than demanding it.",
    ],
  },
  {
    slug: "placeholder-company-three",
    type: "company",
    status: "standard",
    published: false,
    name: "[Company Name]",
    title: "[Sector] · [Tagline]",
    publishedDate: "2026-04-02",
    readTime: "5 min read",
    category: "BUILDER",
    byline: "Profile by Noam Polinger",
    excerpt:
      "[One-line description of the company and what makes it worth knowing.]",
    pullQuote: "[A resonant one-line quote about this company.]",
    heroImage: "/images/features/placeholder.jpg",
    body: [
      "Placeholder first paragraph for this company feature. Builders in a space where no one expected a builder.",
      "A second paragraph on the category they are creating rather than entering.",
      "A closing paragraph on the room they are trying to make for others.",
    ],
  },
  {
    slug: "placeholder-company-four",
    type: "company",
    status: "standard",
    published: false,
    name: "[Company Name]",
    title: "[Sector] · [Tagline]",
    publishedDate: "2026-03-25",
    readTime: "5 min read",
    category: "NEW THIS WEEK",
    byline: "Profile by Noam Polinger",
    excerpt:
      "[One-line description of the company and what makes it worth knowing.]",
    pullQuote: "[A resonant one-line quote about this company.]",
    heroImage: "/images/features/placeholder.jpg",
    body: [
      "Placeholder first paragraph for this company feature. New this week — a company we found through relationship, not a pitch deck.",
      "A second paragraph explaining what makes this company relational at its core.",
      "A closing paragraph that leaves the reader with something to watch.",
    ],
  },

];

export default features;
