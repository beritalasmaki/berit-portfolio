// English copy for everything that isn't a case study or a blog post (those
// live in `src/data`). `fi.ts` must have exactly the same shape: its type is
// derived from this file, so a missing or extra key is a compile error.
//
// Strings with `*word*` markers (hero story) highlight that word in orange.

import type { PartnerGroup } from "@/data/partner-companies";

export const en = {
  site: {
    name: "Berit Alasmäki",
    /** Under the wordmark in the header and footer (uppercase via CSS). */
    role: "UX & Product Designer",
    /** Extra letter-spacing for the name so both lockup lines are equally wide;
     * measured per language (see Logo.tsx). */
    nameTracking: "0.0616em",
    roleTracking: "0.14em",
    homeLabel: "Berit Alasmäki — home",
  },

  meta: {
    titleSuffix: "By Berit Alasmäki",
    home: {
      title: "UX Designer in Finland | Berit Alasmäki",
      description:
        "Berit Alasmäki is a senior UX and UI/UX designer in Finland with 10+ years of experience in expert tools, public sector services, service design and design systems. See selected case studies.",
    },
    blog: {
      title: "Blog",
      description:
        "Writing on UX, product design and bringing AI into organizations, from ten years of design work.",
    },
    jsonLd: {
      jobTitle: "Senior UX & Product Designer",
      description:
        "Senior UX and UI/UX designer based in Finland, with more than ten years of experience designing expert tools, public sector services and design systems.",
      knowsAbout: [
        "UX design",
        "UI design",
        "Product design",
        "Service design",
        "Design systems",
        "DesignOps",
        "User research",
        "Usability testing",
        "Information architecture",
        "Accessibility",
        "AI-assisted design and prototyping",
      ],
      blogName: "Berit Alasmäki — Blog",
    },
  },

  common: {
    backToTop: "Back to top",
    primaryNav: "Primary",
    /** The link to the *other* language, written in that language. */
    otherLanguage: { code: "FI", name: "Suomeksi", aria: "Vaihda kieli suomeksi", lang: "fi" },
  },

  header: {
    nav: {
      caseStudies: { label: "Selected case studies", short: "Case studies" },
      about: "About",
      process: "My Process",
      blog: "Blog",
    },
    backToWork: "Back to work",
    backToBlog: "Back to blog",
    linkedin: "Connect with me on LinkedIn",
    github: "Visit my GitHub",
    linkedinShort: "LinkedIn",
    githubShort: "GitHub",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    work: "Work",
    menu: "Menu",
    menuClose: "Close",
    home: "Berit Alasmäki, home",
    role: "Senior designer",
  },

  /** The redesigned home page: header, hero, what I do, numbers. */
  hero: {
    photoAlt: "Berit Alasmäki",
    greeting: "Moi! I’m Berit.",
    headline: "Bringing clarity to complex products and ease to everyday teamwork.",
    lead: "I’m a senior designer with 10 years of experience in B2B, industrial and public sector products. I take early ideas to a first release, build design systems that teams actually use, and work side by side with developers so nothing gets lost in handoff.",
    links: {
      label: "Find me online",
      linkedin: "LinkedIn",
      github: "GitHub",
      email: "Email",
      opensNewTab: "(opens in a new tab)",
    },
    animation: {
      /** Read by screen readers instead of the video. */
      alt: "Line drawing of Berit writing in her notebook, looking up to think and getting an idea.",
      pause: "Pause animation",
      play: "Play animation",
    },
    servicesLabel: "What I do",
    services: [
      { eyebrow: "Products from 0 to 1", title: "From idea to first release", body: "An early idea becomes a first release that solves the core problem." },
      { eyebrow: "Design systems", title: "Built on what works", body: "Created from what the organisation already has, so many teams stay consistent." },
      { eyebrow: "DesignOps", title: "Design and development in step", body: "Tools, handoff and ways of working that keep a team shipping." },
    ],
    statsLabel: "Experience in numbers",
    stats: [
      { value: "10", label: "years in design" },
      { value: "10", label: "clients" },
      { value: "25+", label: "projects" },
    ],
  },

  /** The intro that plays on the first visit of a session. */
  intro: {
    label: "Intro",
    videoLabel: "Line drawing of Berit writing, thinking and getting an idea.",
    line1: "Moi! I’m Berit.",
    line2: "Let me show you how I work.",
    skip: "Skip intro",
  },

  clients: {
    heading: "Organizations I have worked with",
  },


  caseStudies: {
    heading: "A closer look at the work.",
    tagsLabel: "Project keywords",
    projectOne: "project",
    projectMany: "projects",
    designSystem: {
      label: "Design system · Work sample",
      headline: "DS by Berit",
      tags: ["Design System", "DesignOps"],
      description:
        "I built this design system to demonstrate that I can create, build, evolve and govern one. It covers tokens, accessible components and documentation in code, with a matching UI kit in Figma. Changes are designed in Figma first, and the code follows.",
      logoAlt: "DS by Berit logo",
      uiKitCaption: "UI Kit in Figma",
      uiKitAlt: "The Button page in the Figma UI kit, showing every button state in a light and a dark theme.",
      libraryCaption: "Published Component Library page",
      libraryAlt: "The Buttons page on the published design system site, with its navigation and an on-this-page list.",
      siteLabel: "Open the design system",
      figmaLabel: "Open the Figma UI kit",
      useCaseLabel: "View use case",
      repoLabel: "View the code on GitHub",
      opensNewTab: " (opens in a new tab)",
    },
  },






  partners: {
    heading: "Collaborators",
    // "{name}" is the person's first name.
    linkedin: "{name} on LinkedIn",
    newTab: "(opens in a new tab)",
    // Subtitle of a one-person card that belongs to an organization.
    // Link to the organization's own site (expanded panel).
    orgSite: "Visit {org}",
    roleAtOrg: "{role} at {org}",
    // One entry per card: Anna and Michelle each get their own, side by side.
    // Put several people in one group to share a card. Add a group per new
    // collaborator; organizations live in src/data/partner-companies.ts.
    groups: [
      {
        company: "empact",
        people: [
          {
            name: "Anna Pyyluoma",
            role: "Strategic Design Lead & Co-founder",
            photo: "/empact/anna.png",
            linkedinUrl: "https://www.linkedin.com/in/annapyyluoma/",
            bio: "I'm a service designer who helps organizations work more effectively and work out how the needs created by a changing world should shape what they do. I specialise in strategic design, service design and change management. I'm a skilled facilitator and developer of work communities, and I get excited about working with social innovation. My dream project would involve special groups in an empowering future-visioning initiative that helps organizations adapt their work to meet those groups better. I want to use my design expertise to advance a sustainable future and inclusivity.",
          },
        ],
      },
      {
        company: "empact",
        people: [
          {
            name: "Michelle Sahal Estimé",
            role: "Inclusive Design Lead & Co-founder",
            photo: "/empact/michelle.png",
            linkedinUrl: "https://www.linkedin.com/in/michelle-sahalestime/",
            bio: "I'm a service designer who wants to make both the digital and the physical society more equal and more useful to all of us. I've worked on equality-related challenges for 14 years, in non-profits, at the UN, in academia and at a consultancy. Human-centred design has been an essential part of my work since 2016. My health and communications background in the third sector gives me a strong base for helping associations, unions and small businesses build impactful, accessible services. I'm especially energised by projects where I can concretely involve minorities in the design process, and so help create equal organizations and services.",
          },
        ],
      },
    ] as PartnerGroup[],
  },

  /** Home page, phase 2: organisations, approach, contact. */
  approach: {
    label: "My approach",
    title: "From vision to MVP",
    steps: [
      { title: "Target state (vision)", body: "Explore the problem without today's limits. It shows the direction and gets the team behind it." },
      { title: "Realistic improvement", body: "Fits today's limits and still works later. Together we look for where a small extra effort adds the most value." },
      { title: "First release (MVP)", body: "Scoped with developers and the product owner. Solves the core problem." },
    ],
    loopAlt: "A learning loop with five stages: research, define, ideate, try and learn, around the overlap of user, business and development.",
    loopStages: ["Research", "Define", "Ideate", "Try", "Learn"],
    loopCircles: ["User", "Business", "Development"],
    loopHint: "Select a stage to read more.",
    loopPause: "Pause animation",
    loopPlay: "Play animation",
    loopNotes: [
      "Talk to users, look at the context and find out what actually needs solving.",
      "Pick the problem worth solving and agree what success looks like.",
      "Explore options together with developers and the business before settling on one.",
      "Build the smallest thing that can be tested, and put it in front of real people.",
      "See what worked and what did not, and decide what to try next.",
    ],
    loopTitle: "Development work is never a straight line with an end, but a learning loop.",
    loopBody: "Each round teaches the team something new and shows what to try next. A round only counts when it works for the user, the business and development at once.",
    lenses: [
      { label: "User", question: "Does it solve a real problem for the people using it?" },
      { label: "Development", question: "Can it be built, maintained and grown?" },
      { label: "Business", question: "Does it move the outcomes that matter?" },
    ],
  },
  contactHome: {
    heading: ["Building something new?", "Let's talk."],
    lead: "Starting something new, or growing a design system and the way your team works? Let's talk.",
    email: "Email me",
    linkedin: "LinkedIn",
    opensNewTab: "(opens in a new tab)",
    copyright: "© {year} Berit Alasmäki",
  },

  /** About page (Figma "About 1440"). */
  aboutPage: {
    meta: {
      title: "About Berit Alasmäki | Senior UX & Product Designer",
      description:
        "Product designer with over ten years of experience in complex digital products and the systems behind them. Experience, education, skills and ways of working.",
    },
    title: "About",
    portraitAlt: "Portrait of Berit Alasmäki against an orange wall.",
    lead: "I’m a product designer who has spent over ten years designing complex digital products and the systems underneath them.",
    paragraphs: [
      "Most of my work has been in industrial, public sector, education and environmental data domains. I have often been the only designer on a project, responsible for product direction, UX structure and the handoff to development. Ambiguous situations are familiar territory: I work with domain experts and developers to define what really needs to be built, and I use AI tools to build working prototypes in code, so ideas can be tried out before development starts.",
      "More than individual features, I am interested in the foundation that products grow on: design systems, collaboration between teams and shared practices that keep design and development aligned as a product becomes more complex.",
    ],
    facts: {
      location: { label: "Location", lines: ["Remote: anywhere", "Onsite: Helsinki, Finland"] },
      languages: { label: "Languages", lines: ["Finnish: native", "English: excellent", "Swedish: basic"] },
      contact: { label: "Contact", email: "Email", linkedin: "LinkedIn", github: "GitHub" },
    },
    experience: {
      title: "10+ years of experience",
      jobs: [
        {
          company: "Gofore Oyj",
          years: "2018—2026",
          role: "Senior UX Designer / Product Designer Consultant",
          summary: "I designed interfaces and user experiences across more than 25 digital service projects, scaled design systems and brought AI tools into the design process.",
        },
        {
          company: "Leadin",
          years: "2017",
          role: "Front-end Developer / UX Designer Consultant",
          summary: "I combined UI design with front-end implementation and learned to work with developers with code in mind.",
        },
        {
          company: "Xoop Oy",
          years: "2012—2016",
          role: "Design, Marketing & Product Development",
          summary: "UI design, branding and digital marketing in a fast-growing startup. It gave me a foundation in rapid prototyping and in taking products to completion end to end.",
        },
      ],
    },
    education: {
      title: "Education",
      degrees: [
        { name: "MBA, Digitalisation Management and Development", school: "Vaasa University of Applied Sciences · 2026" },
        { name: "BBA, Business Information Technology", school: "Vaasa University of Applied Sciences · 2018" },
      ],
      thesisLabel: "Thesis",
      thesisTitle: "Design System Governance, Contribution Model, Migration and Adoption",
      thesisLink: "Read the thesis on Theseus (in Finnish)",
      thesisUrl: "https://www.theseus.fi/items/f6a21835-ccc6-496c-b6a3-341a814a798c",
      opensNewTab: "(opens in a new tab)",
    },
    skills: {
      title: "Skills and tools",
      skillsLabel: "Skills",
      skills: [
        "Design Systems",
        "DesignOps",
        "UI/UX Design",
        "Service Design / Strategic Design",
        "Design & Code (Front-End Development)",
        "Accessibility / WCAG",
        "AI-powered Design",
      ],
      toolsLabel: "Tools",
      tools: ["Figma", "Claude Design", "Miro / Mural", "Adobe Illustrator", "VSCode", "Claude Code"],
    },
    /** Phone only (Figma "About me"): the longer story, between the intro and the rest. */
    aboutMe: {
      title: "About me",
      paragraphs: [
        "I come from a small town in Satakunta, and I never expected to end up in tech, let alone design. I studied information technology and software development, but my path into the field began in high school, when a friend invited me to join his startup. I stayed for about four years and gained solid hands-on experience with both code and design tools. Design and code have held my interest ever since.",
        "I have worked as a designer for ten years, nine of them as a consultant. Work across public sector platforms, industrial tools and environmental data has taught me to move easily between industries. More than 25 projects have taught me to take full responsibility for my output, whether I work alone or in a team.",
        "What matters to me is a clear direction, a good team spirit and work that is done properly and with care.",
      ],
      linkedin: "Connect on LinkedIn",
    },
    /** Phone only (Figma "How I think"): the two newest posts as round links. */
    think: {
      title: "How I think",
      subtitle: "Notes on design systems, AI and how teams build products.",
      allPosts: "All posts",
    },
    working: {
      title: "Working with me",
      subtitle: "What it is like to work together.",
      rows: [
        { title: "I challenge ideas, not people.", body: "If something won't work for users or developers, I say so early. I always give my reasons instead of just an opinion." },
        { title: "I'll make the coffee and look after the team spirit.", body: "Good work comes from a good frame of mind. I keep the atmosphere light even when deadlines are tight." },
        { title: "I notice the details that matter.", body: "Not every detail needs attention, but the ones that affect trust or usability always get mine." },
        { title: "I ask for feedback at the start, not only at the end.", body: "I would rather show an unfinished version early than a polished one too late for anything to change." },
        { title: "I understand both the user's needs and the developer's everyday work.", body: "Good design has to work for the person using it and the person building it. I try to keep both in mind." },
      ],
    },
  },


  caseStudy: {
    fig: {
      atGlance: "At a glance",
      openAll: "Open all",
      closeAll: "Close all",
      nextUseCase: "Next use case",
      nextPrefix: "Next:",
      viewUseCase: "View use case",
      sectionsShort: "Sections",
      videoLabel: "VIDEO",
      playDemo: "Play the demo",
      pageNav: "On this page",
      nav: ["Situation", "Vision", "Progress", "Design system", "Accessibility", "Outcome", "Learnings"],
    },
    backLink: "Back to work",
    breadcrumbEyebrow: "Case study",
    liveProject: "Visit live project ↗",
    role: "Role:",
    focus: "Focus:",
    readingTime: "~{min} min read",
    startingPointEyebrow: "The brief",
    watchVideo: "Watch the walkthrough",
    startingPoint: "Starting Point",
    aboutProject: "About the project",
    screensToc: "Examples of UI-screens",
    selectedScreens: "Selected screens",
    screensNote: "Desktop and mobile, one platform",
    screensHeading: "Examples of UI screens",
    prevScreenshot: "Previous screenshot",
    nextScreenshot: "Next screenshot",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    close: "Close ✕",
    swipeHint: "‹ swipe to see more ›",
    story: {
      tldr: "TL;DR",
      background: "Background",
      problem: "The challenge",
      constraints: "What made it hard",
      process: "Process",
      shipped: "What shipped",
      impact: "Impact",
      reflections: "Reflections",
      enlarge: "Open larger: {caption}",
    },
    impactEyebrow: "Results",
    impact: "The Impact",
    startedEyebrow: "Background",
    started: "How it started",
    challengesEyebrow: "The hard parts",
    challenges: "Challenges & Problem-Solving",
    differentlyEyebrow: "In hindsight",
    differently: "What I would do differently",
    otherEyebrow: "Keep reading",
    other: "Other case studies",
    viewCaseStudy: "View case study →",
    backToMain: "Back to main page",
    glance: { eyebrow: "At a glance", heading: "The short version", problem: "The problem", role: "My role", decisions: "Decisions I made", outcome: "The outcome" },
    onThisPage: "On this page",
    navigateTo: "Navigate to...",
    showMore: "Show more",
    showLess: "Show less",
  },

  blog: {
    eyebrow: "Blog",
    heading: ["Notes on design & ", "change"],
    intro:
      "Writing on UX, product design and bringing AI into organizations, drawn from the projects I've worked on.",
    postsLabel: "Posts",
    filterLabel: "Filter posts by topic",
    allPosts: "All posts",
    countAll: "{count} posts",
    countTopic: "{count} posts about {topic}",
    noPosts: "No posts yet — check back soon.",
    topics: "Topics",
    readPost: "Read the post",
    seriesPart: "Part {part}",
    seriesPartOf: "Part {part} of {total}",
    readingTime: "~{min} min read",
    updated: "Updated",
    series: "Series",
    youAreHere: "(you are here)",
    intro_toc: "Introduction",
    keepReading: "Keep reading",
    moreFromBlog: "More from the blog",
    backToAll: "Back to all posts",
    share: "Share",
    opensNewTab: " (opens in a new tab)",
    copyLink: "Copy link",
    linkCopied: "Link copied",
    copyFailed: "Couldn't copy — copy the address from the address bar",
    more: "More…",
    diagram: "Diagram",
    ladderRung: "rung",
    okr: {
      objective: "Objective",
      objectiveQuestion: "Where are we heading?",
      measuredBy: "measured by key results",
      keyResults: "Key results",
      keyResultsQuestion: "How do we know we got there?",
      keyResultsHint: "A number you can check",
      achievedThrough: "achieved through initiatives",
      initiatives: "Initiatives",
      initiativesQuestion: "What do we do about it?",
      initiativesHint: "Can change along the way",
    },
  },
};

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : T extends object
      ? { [K in keyof T]: Widen<T[K]> }
      : T;

export type Dictionary = Widen<typeof en>;
