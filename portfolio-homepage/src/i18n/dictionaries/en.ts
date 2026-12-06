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

  mindTabs: {
    heading: "How do I work?",
    aside: "Three questions about how I work.",
    tablistLabel: "Questions",
    tabs: [
      {
        question: "How do I keep my collaboration skills up to date?",
        body: "Developer collaboration looks different than it did a few years ago. I stay in the conversation while developers build, instead of handing over a finished design and disappearing. I build working prototypes myself with tools like Claude Design, and I also work directly in code: a component, or a specific part of a site, as a first version for a developer to review. Developers see real components early, with their loading, error and empty states, instead of static images to interpret.",
        highlight:
          "On a municipal education system with many municipalities and vendors, I ran the team's daily meetings and created the workshop process the team used to move from research to real concepts.",
        linkLabel: "See the Municipal Education System case study →",
        study: "education-platform",
      },
      {
        question: "How do I approach complex problems?",
        body: "I start by mapping the problem: who is affected, how the work happens today and where it gets stuck. Then I build early concepts and test them with real users. I plan enough to get moving, not every detail in advance, then adapt as we learn. I keep the goal and the measures of success in sight, so each change still points at the goal.",
        highlight:
          "Modernizing old environmental data systems meant working with tools researchers had used for years without a clear structure. Instead of waiting for a perfect solution, I focused on releasing something useful quickly, and then improving it based on what we learned.",
        linkLabel: "See the Environmental Data Systems case study →",
        study: "environmental-data-tool",
      },
      {
        question: "How do I know a design is ready to build?",
        body: "I prefer to release something, learn from real feedback, and improve it, instead of spending too much time perfecting a first version nobody has tested yet.",
        highlight:
          "A university's digital portal launched as a first version, then kept improving based on real usage after launch.",
        linkLabel: "See the University Onboarding case study →",
        study: "university-ai-tool",
      },
    ] as { question: string; body: string; highlight: string; linkLabel: string; study: string }[],
  },

  caseStudies: {
    heading: "A closer look at the work.",
    projectOne: "project",
    projectMany: "projects",
    designSystem: {
      label: "Design system · Work sample",
      headline: "DS by Berit",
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

  about: {
    heading: "About Me",
    aside: "The person behind the pixels.",
    closing: "Before the work starts, we agree together on what success looks like.",
    greeting: "Hi! Glad you stopped by. ♥",
    photoAlt: "Berit Alasmäki",
    paragraphs: [
      "I come from a small town in Satakunta, and I never expected to end up in tech, let alone design. I studied information technology and software development, but my path into the field began in high school, when a friend invited me to join his startup. I stayed for about four years and gained solid hands-on experience with both code and design tools. Design and code have held my interest ever since.",
      "I have worked as a designer for ten years, nine of them as a consultant. Work across public sector platforms, industrial tools and environmental data has taught me to move easily between industries. More than 25 projects have taught me to take full responsibility for my output, whether I work alone or in a team.",
      "What matters to me is a clear direction, a good team spirit and work that is done properly and with care.",
    ],
    linkedin: "Connect on LinkedIn",
    musicLabel: "Music I keep listening to",
    musicTitle: "Spotify playlist: music I keep listening to",
    workingWithMe: {
      heading: "Working with me",
      hintHover: "hover for more",
      hintPress: "press for more",
      items: [
        {
          statement: "I challenge ideas, not people.",
          detail:
            "If something won't work for users or developers, I say so early. I always give my reasons instead of just an opinion.",
        },
        {
          statement: "I'll make the coffee and look after the team spirit.",
          detail: "Good work comes from a good frame of mind. I keep the atmosphere light even when deadlines are tight.",
        },
        {
          statement: "I notice the details that matter.",
          detail: "Not every detail needs attention, but the ones that affect trust or usability always get mine.",
        },
        {
          statement: "I ask for feedback at the start, not only at the end.",
          detail: "I would rather show an unfinished version early than a polished one too late for anything to change.",
        },
        {
          statement: "I understand both the user's needs and the developer's everyday work.",
          detail:
            "Good design has to work for the person using it and the person building it. I try to keep both in mind.",
        },
      ],
    },
  },

  whatIDo: {
    heading: "What I do",
    groups: [
      {
        title: "User research and understanding everyday work",
        body: "I research and interview users, test usability, and map customer journeys and service blueprints. I want to understand how work is actually done before deciding what to build.",
      },
      {
        title: "UI/UX design and development (Software Design Engineering)",
        body: "I design interfaces and user journeys and create process diagrams and prototypes. Because I can read and modify front-end code, I build coded prototypes, or pages and components that go to production, instead of static images.",
      },
      {
        title: "Design systems and DesignOps",
        body: "I build design systems from tokens to components so that developers can use them directly. DesignOps keeps design and development in step: shared tools, clear naming, documentation and ways of working that let a team deliver consistently.",
      },
      {
        title: "AI-assisted design and development",
        body: "I use AI tools to build prototypes and components. I don't accept their output as it is. I direct it by defining the ground rules and reviewing the result critically. My own design system was built this way.",
      },
      {
        title: "Facilitation and co-design",
        body: "I facilitate workshops that bring users, stakeholders and developers to the same table, from mapping current pain points to co-designing what comes next.",
      },
      {
        title: "Planning and measuring",
        body: "I help teams plan and prioritise. Metrics tell me whether the work is heading in the right direction, and I believe even an unfinished but usable version should reach people as early as possible.",
      },
    ],
  },

  process: {
    headingLines: ["Every project gets", "the approach it needs."],
    intro:
      "Sometimes that means weeks of research before anything gets drawn. Sometimes it means a prototype in someone's hands the same afternoon. Pick a project type to see how the shape changes.",
    kindQuestion: "What kind of project?",
    tablistLabel: "Project type",
    timelineHeading: "Typical timeline",
    weekPrefix: "W",
    weekUnit: "w",
    decimal: ".",
    emptyTitle: "Click a step to see how I work.",
    emptyBody: "Each one has a reason it exists, and a reason I sometimes leave it out.",
    whenLabel: "When I use this",
    skipLabel: "I skip this when…",
    categories: {
      research: "Research",
      design: "Design",
      code: "Code",
      testing: "Testing",
      systems: "Systems",
      ship: "Launch",
    },
    tabs: {
      zeroToOne: { label: "0→1 Product", duration: "~10 weeks" },
      prototype: { label: "Rapid Prototype", duration: "~2 weeks" },
      designSystem: { label: "Design System", duration: "~6 weeks" },
      redesign: { label: "Redesign", duration: "~8 weeks" },
    },
    stages: {
      research: {
        name: "Research",
        block: "Research",
        when: "When I'm working in a new domain, or the problem is tricky. I talk to real users, look around, and find out what actually needs solving.",
        skip: "The problem is already well understood, or we need to move fast and learn from a real release.",
      },
      discovery: {
        name: "Discovery",
        block: "Discovery",
        when: "I talk to the people involved (stakeholders), look at similar products (competitive analysis), and learn what limits we're working with (business constraints).",
        skip: "It's a small personal project, or the limits are already clear.",
      },
      flows: {
        name: "Flows & IA",
        block: "Flows & IA",
        when: "For big products with many paths. I draw out the whole journey (user flows, information architecture) before I design any screens.",
        skip: "It's a simple tool where there's really only one way through.",
      },
      wireframes: {
        name: "Wireframes",
        block: "Wireframes",
        when: "When I need to test if the structure makes sense before I make it look good.",
        skip: "I already know the direction, or it's faster to just build it.",
      },
      ui: {
        name: "UI Design",
        block: "UI Design",
        when: "Making it look and feel right (components, interactions, visual polish).",
        skip: "We're doing quick prototypes where we just want to learn something fast, not make it pretty.",
      },
      testing: {
        name: "User Testing",
        block: "User Testing",
        when: "Before big decisions or launches. I watch real users use it and listen to what they say.",
        skip: "It's a small change where we can just check the numbers afterward.",
      },
      iterate: {
        name: "Iterate",
        block: "Iterate",
        when: "After every round of feedback. The first version is never the final one.",
        skip: "Never. This step always happens.",
      },
      handoff: {
        name: "Handover",
        block: "Handover",
        when: "Writing down exactly what should be built, and working closely with developers so nothing gets lost along the way.",
        skip: "I'm building it myself, or working side by side with a developer already.",
      },
      ship: {
        name: "Launch",
        block: "Launch",
        when: "Release it to real users and learn from how they actually use it.",
        skip: "Never. Releasing it is how you find out whether it works.",
      },
      aiAssisted: {
        name: "AI-assisted",
        block: "AI-assisted",
        when: "Using AI to sketch ideas, write code, or try out options faster.",
        skip: "The work needs careful thinking and real craft, not speed.",
      },
      buildInCode: {
        name: "Build in Code",
        block: "Build in Code",
        when: "When building it is the fastest way to know if it works, especially for things users need to feel and use.",
        skip: "We still don't know what we're building yet.",
      },
      tokens: {
        name: "Tokens & Systems",
        block: "Tokens & Systems",
        when: "Setting up building blocks and rules (components and design tokens) that the whole team can reuse, plus the documentation to go with it.",
        skip: "It's a one-off project that won't need to grow or be reused.",
      },
    },
  },

  aiProcess: {
    kicker: "Starting point · First version",
    heading: "How my process works with AI",
    body: "I use AI to draft and to check, never to decide. The project's context is written down first, so the AI works from facts and not from guesses, and real people test. In client projects I use this only when the client allows AI tools.",
    linkLabel: "Read how I work with AI →",
  },

  contact: {
    headingLine1: "What could we",
    headingLine2Before: "make ",
    headingAccent: "better?",
    lead: "Tell me what you're building, what's getting in the way, and where you want to go.",
    linkedin: "Connect on LinkedIn",
    statuses: ["Open to work", "Open to networking", "Open to brainstorming"],
    statusWidth: "172px",
    statusSrOnly: "Open to work, networking, and brainstorming",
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
      "Most of my work has been in industrial, public sector, education and environmental data domains. I have often been the only designer on a project, responsible for product direction, UX structure and the handoff to development. Ambiguous situations are familiar territory: I work with domain experts and developers to define what really needs to be built, and I write working code alongside the team.",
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

  footer: {
    credit: "Designed & built by Berit. Powered by Claude and Vercel.",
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
