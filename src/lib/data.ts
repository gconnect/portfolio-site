// Personal Information - Glory Justin
export const personalInfo = {
  name: "Glory Justin",
  nickname: "Agatevure",
  title: "Protocol Engineer | AI Researcher | Founder",
  tagline: "Building the future of decentralized systems",
  location: "Nigeria",
  email: "agatevureglory@gmail.com",
  linkedin: "https://www.linkedin.com/in/glory-agatevure/",

  shortBio:
    "Protocol & AI Researcher, Software Engineer, Technical Writer, Content Creator, and Founder. Building innovative solutions across blockchain, Web3, AI, and mobility technology.",

  fullBio: `I’m a Protocol Engineer & Researcher contributing to the Ethereum Protocol, with hands-on work across critical infrastructure including the Ephemery testnet, Execution and Consensus layers, and node operations. My experience spans mobile development to full-stack engineering, with deep expertise in Java, NestJS, and blockchain technologies. Beyond engineering, I’m passionate about technical writing and community building, serving as a GDG Organizer and Women Techmaker advocate.`,
};

// FOUNDER/STARTUP PROJECTS
export const founderProjects = [
  {
    name: "Movve.xyz",
    role: "Founder",
    description: "A decentralized AI powered ride-hailing solution built with a team of builders",
    url: "https://movve.xyz",
    status: "Building",
  },
  {
    name: "Africinnovate",
    role: "Founder",
    description: "African innovation and technology platform",
    url: "https://www.africinnovate.com/",
    status: "Active",
  },
];

// SELECTED ENGINEERING PROJECTS — independent work and contributions to client/team products
type SelectedEngineeringProject = {
  name: string;
  description: string;
  role: string;
  relationship: "Independent project" | "Client/team contribution";
  github?: string;
  demo?: string;
  url?: string;
  technologies: string[];
  category: string;
  year: string;
};

export const selectedEngineeringProjects: SelectedEngineeringProject[] = [
  {
    name: "CartDevKit",
    description: "A comprehensive developer toolkit for building decentralized applications on Cartesi blockchain. Includes CLI tools, templates, and documentation for rapid dApp development.",
    role: "Developer tooling & documentation",
    relationship: "Independent project",
    github: "https://github.com/gconnect/cartdev-kit",
    demo: "https://africlab.gitbook.io/cartdevkit/",
    technologies: ["TypeScript", "Cartesi", "Docker", "CLI"],
    category: "Blockchain",
    year: "2024",
  },
  {
    name: "RubiMedik",
    description: "Contributed to a digital healthcare platform connecting patients, healthcare providers and blood donors, with mobile and backend workflows for healthcare access.",
    role: "Full-stack & mobile engineering",
    relationship: "Client/team contribution",
    url: "https://rubimedik.com/",
    technologies: ["React Native", "TypeScript", "NestJS", "PostgreSQL"],
    category: "Healthcare",
    year: "2026",
  },
  {
    name: "Keluma",
    description: "Contributed to a school management platform supporting school administration, attendance, assignments and communication between teachers, students and parents.",
    role: "Full-stack engineering",
    relationship: "Client/team contribution",
    url: "https://portal.africinnovate.com/",
    technologies: ["React", "TypeScript", "Node.js", "Progressive Web App"],
    category: "Education",
    year: "2026",
  },
  {
    name: "Platoon",
    description: "Contributed to a workforce financial operations platform, with engineering work across payroll processing, payment workflows and statutory deductions.",
    role: "Backend engineering",
    relationship: "Client/team contribution",
    url: "https://www.platoonco.com/",
    technologies: ["Backend engineering", "Payroll", "Payment integration"],
    category: "Fintech",
    year: "2026",
  },
  {
    name: "DuceCRM",
    description: "Contributed to TechDuce Africa’s customer relationship management product, working on backend services, sales pipelines and customer operations workflows.",
    role: "Backend engineering",
    relationship: "Client/team contribution",
    url: "https://app.ducecrm.com",
    technologies: ["NestJS", "PostgreSQL", "Redis", "GraphQL"],
    category: "Business software",
    year: "2026",
  },
];

// OPEN SOURCE CONTRIBUTIONS
export const openSourceContributions = [
  {
    name: "Ephemery Testnet",
    organization: "Ethereum Foundation",
    description: "Running validator nodes and implementing client specifications for the Ephemery testnet - a resettable Ethereum testnet for protocol development",
    role: "Core Contributor",
    url: "https://ephemery.dev/",
    github: "https://github.com/ephemery-testnet",
    technologies: ["Ethereum", "Solidity", "Go", "Java"],
    category: "Protocol",
    highlight: true,
  },
  {
    name: "Teku Consensus Client",
    organization: "Consensys",
    description: "Implemented native Ephemery testnet support and resolved multiple issues on the Ethereum consensus layer client",
    role: "Contributor",
    url: "https://github.com/Consensys/teku",
    github: "https://github.com/Consensys/teku",
    technologies: ["Java", "Ethereum", "Consensus Layer"],
    category: "Protocol",
    highlight: true,
  },
  {
    name: "Besu Execution Client",
    organization: "Hyperledger",
    description: "Implemented native Ephemery testnet support and contributed bug fixes to the Ethereum execution layer client",
    role: "Contributor",
    url: "https://github.com/hyperledger/besu",
    github: "https://github.com/hyperledger/besu",
    technologies: ["Java", "Ethereum", "Execution Layer"],
    category: "Protocol",
    highlight: true,
  },
  {
    name: "Ethereum Protocol Fellowship Wiki",
    organization: "Ethereum Foundation",
    description: "Contributed research documentation and protocol roadmap resources for the EPF program",
    role: "Documentation Lead",
    url: "https://epf.wiki/#/wiki/research/roadmap?id=resources",
    github: "https://github.com/eth-protocol-fellows/protocol-studies",
    technologies: ["Markdown", "Research", "Documentation"],
    category: "Documentation",
    highlight: true,
  },
  {
    name: "Ethereum.org Website",
    organization: "Ethereum Foundation",
    description: "Contributed documentation improvements to the official Ethereum website",
    role: "Contributor",
    url: "https://github.com/ethereum/ethereum-org-website/pull/13870#issuecomment-2427157500",
    github: "https://github.com/ethereum/ethereum-org-website/pull/13870",
    technologies: ["MDX", "Documentation"],
    category: "Documentation",
  },
  {
    name: "WikiEducation Dashboard",
    organization: "Wikimedia Foundation",
    description: "Contributed MVP to MVVM architecture migration and UX improvements to the educational platform",
    role: "Contributor",
    url: "https://meta.wikimedia.org/wiki/User:Agatevureglory",
    github: "https://github.com/WikiEducationFoundation/WikiEduDashboard",
    technologies: ["Kotlin"],
    category: "Education",
  },
  {
    name: "Global WordNet Documentation",
    organization: "Global WordNet Association",
    description: "Contributed to the documentation system for the Global WordNet linguistic database",
    role: "Contributor",
    url: "https://substack.com/home/post/p-142572355",
    github: "https://github.com/globalwordnet/gwadoc",
    technologies: ["Python", "Documentation", "NLP"],
    category: "Documentation",
  },
];

// ACHIEVEMENT CATEGORIES
export const eb1Achievements = {
  originalContributions: [
    {
      title: "Ephemery Testnet Client Implementation",
      description:
        "Implemented the Ephemery testnet for Teku/Besu Ethereum clients",
      impact: "Impacting 50K+ users & developers worldwide",
      evidence: "Core Ethereum infrastructure contribution",
      url: "https://hackmd.io/@gconnect/BJRx9D7Z1l",
    },
    {
      title: "Protocol Documentation",
      description: "Authored comprehensive protocol documentation",
      impact: "Increased developer engagement by 300%",
      evidence: "Measurable community growth metrics",
      url: "https://epf.wiki/#/wiki/research/roadmap?id=the-surge",
    },
    {
      title: "NFT Marketplace Frontend",
      description: "Built NFT marketplace contributing to trading ecosystem",
      impact: "$2M+ in trading volume",
      evidence: "Direct financial impact documentation",
      url: "https://opensea.io/collection/surge-passport",
    },
  ],

  publications: [
    {
      title:
        "Liquidity Management and Firm Value of Quoted Manufacturing Companies in Nigeria",
      type: "Academic Research",
      publication: "University of Uyo, Department of Accounting",
      date: "June 2022",
      coAuthors: [
        "Etim Osim Etim",
        "Nsima Johnson Umoffong",
        "Ekwere Raymond Enang",
      ],
      url: "https://www.researchgate.net/scientific-contributions/Glory-Agatevure-2232318568",
    },
    {
      title: "Algorand Developer Tutorials",
      type: "Technical Tutorials",
      publication: "Algorand Developer Portal",
      description: "Azure KeyVault for Wallet Transactions & Android Smart Contract with Kotlin",
      tutorials: [
        {
          title: "Using Azure KeyVault for Wallet Transactions",
          url: "https://developer.algorand.org/tutorials/using-azure-keyvault-for-wallet-transactions/",
        },
        {
          title: "Build Algorand Android Smart Contract Using Kotlin",
          url: "https://developer.algorand.org/tutorials/build-algorand-android-smart-contract-using-kotlin/",
        },
      ],
      url: "https://developer.algorand.org/tutorials/using-azure-keyvault-for-wallet-transactions/",
    },
  ],

  judgingExperience: [
    {
      role: "SARSEF 2026, Virtual Exhibit Judge",
      organization: "SARSEF Regional Science and Engineering Fair",
      description: "Judged virtual science and engineering exhibits in the Energy and Change category; completed 10 volunteer hours.",
      url: "/images/awards/sarsef-2026-judging-certificate.png",
      photos: ["/images/awards/sarsef-2026-judging-certificate.png"],
    },
    {
      role: "Technovation Girls 2026, Gold Judge",
      organization: "Technovation Girls",
      description: "Awarded Gold Judge recognition for personalized, actionable feedback on 11+ technology projects in the 2026 programme.",
      url: "/images/awards/technovation-girls-2026-gold-judge.png",
      photos: ["/images/awards/technovation-girls-2026-gold-judge.png"],
    },
    {
      role: "GDG Eket 2023, Hackathon Judge/Mentor",
      organization: "GDG Eket",
      description: "Evaluated and mentored participants at DevFest Eket 2023 Hackathon",
      url: "https://gdg.community.dev/events/details/google-gdg-eket-presents-devfest-eket-2023/",
    },
    {
      role: "Pycon Nigeria 2020, Speaker Talks Reviewer",
      organization: "Pycon Nigeria",
      description: "Reviewed talks submissions and presentations from speakers",
      url: "https://ng.pycon.org/",
    },
    {
      role: "GDG Eket, Speaker Talks Reviewer",
      organization: "GDG Eket",
      description: "Reviewed talks submissions and presentations from speakers",
      url: "https://gdg.community.dev/gdg-eket/",
    },
  ],

  speakingEngagements: [
    // 2026 Events
    {"event": "Web3 Fest Africa", "location": "Uyo, Nigeria", "year": 2026, "topic": "Beyond Smart Contract: Powering Africa Blockchain Infrastructure — an Ephemery validator node case study using Prysm and Besu.", "type": "Speaker", "photos": ["/images/events/2026/web3fest-africa-speaking.webp", "/images/events/2026/web3fest-africa-speaker.webp"], "link": "https://wfa-2026.eventcrib.com/"},
    {"event": "Google Developers Festival (DevFest Uyo)", "location": "Uyo, Nigeria", "year": 2026, "topic": "Agents on a Naira Budget: Building Cost-Smart AI Operations with Google’s ADK and Gemini.", "type": "Speaker", "photos": ["/images/events/2026/devfest-uyo-speaking.webp", "/images/events/2026/devfest-uyo-speaker.webp", "/images/events/2026/devfest-uyo-audience.webp"], "link": "https://gdg.community.dev/events/details/google-gdg-uyo-presents-devfest-uyo-2026/"},
    {"event": "Google Developer Festival (DevFest Eket)", "location": "Eket, Nigeria", "year": 2026, "topic": "Co-organized with GDG Eket; hands-on Google AI tools and codelabs for more than 100 participants.", "type": "Organizer", "photos": ["/images/events/2026/devfest-eket-audience.webp", "/images/events/2026/devfest-eket-speaker.webp"], "link": "https://gdg.community.dev/events/details/google-gdg-eket-presents-devfest-eket-2026/"},
    {"event": "Skill Up Eket", "location": "Eket, Nigeria", "year": 2026, "topic": "Sharing my journey in technology and lessons from building a career in tech.", "type": "Speaker", "photos": ["/images/events/2026/skill-up-eket-speaking.webp", "/images/events/2026/skill-up-eket-stage.webp", "/images/events/2026/skill-up-eket-audience.webp"], "link": ""},
    {"event": "AfricInnovate Summer TechCamp", "location": "Eket, Nigeria", "year": 2026, "topic": "Organized a one-month holiday technology programme for more than 25 children.", "type": "Organizer", "photos": [], "link": ""},
    {"event": "WordCamp Eket", "location": "Eket, Nigeria", "year": 2026, "topic": "From Idea to Income: Building Scalable WordPress Projects & Teams.", "type": "Panelist", "photos": ["/images/events/2026/wordcamp-eket-panel.webp", "/images/events/2026/wordcamp-eket-speaking.webp"], "link": "https://eket.wordcamp.org/2026/recap-eket-hosts-its-first-wordcamp-from-idea-to-income-building-opportunities-with-wordpress/"},
    {"event": "Akwa Ibom State University", "location": "Akwa Ibom, Nigeria", "year": 2026, "topic": "Transforming Passion into Profit as a Young Woman.", "type": "Panelist", "photos": ["/images/events/2026/aksu-panel.webp", "/images/events/2026/aksu-speaking.webp"], "link": ""},
    {"event": "Django Girls Eket", "location": "Eket, Nigeria", "year": 2026, "topic": "Hands-on Python and Django workshop, with AI-assisted building, for more than 50 women.", "type": "Organizer", "photos": ["/images/events/2026/django-girls-eket.webp", "/images/events/2026/django-girls-eket-speaking.webp"], "link": "https://djangogirls.org/en/eket/"},
    {"event": "Technovation Girls", "location": "Virtual", "year": 2026, "topic": "Volunteer judge for the 2025–2026 programme (virtual).", "type": "Judge", "photos": [], "link": ""},
    {"event": "Women Techmakers IWD Eket: Break the Pattern", "location": "Eket, Nigeria", "year": 2026, "topic": "Organized a community event with approximately 30 participants.", "type": "Organizer", "photos": ["/images/events/2026/wtm-iwd-eket-speaking.webp", "/images/events/2026/wtm-iwd-eket-group.webp"], "link": "https://gdg.community.dev/events/details/google-gdg-eket-presents-break-the-pattern-international-womens-day-celebration/"},
    {"event": "Build with AI Eket: From Prompt to Product", "location": "Eket, Nigeria", "year": 2026, "topic": "Organized with GDG Eket; hands-on AI building and deployment to Google Cloud for more than 50 participants.", "type": "Organizer", "photos": ["/images/events/2026/build-with-ai-eket-group.webp", "/images/events/2026/build-with-ai-eket-speaking.webp", "/images/events/2026/build-with-ai-eket-demo.webp"], "link": "https://gdg.community.dev/events/details/google-gdg-eket-presents-build-with-ai-eket-2026-from-prompt-to-product/"},
    {"event": "Founders’ Friday", "location": "Eket, Nigeria", "year": 2026, "topic": "AfricInnovate hosted the venue; presented products and joined the discussion. Venue host, not event organizer.", "type": "Venue Host", "photos": ["/images/events/2026/founders-friday-group.webp", "/images/events/2026/founders-friday-guest.webp"], "link": "https://lu.ma/foundersfridaynig"},
    {"event": "SARSEF Regional Science and Engineering Fair", "location": "Virtual", "year": 2026, "topic": "Virtual exhibit judge, Energy and Change category; 10 volunteer hours.", "type": "Judge", "photos": [], "link": ""},

    // 2025 Events
    {
      event: "Google Developers Festival (DevFest Uyo)",
      location: "Uyo, Nigeria",
      year: 2025,
      topic: "Building Safe, Secure and Scalable Solutions using AI",
      type: "Panelist",
      photos: ["/images/events/2025/devfest-uyo-panel2.jpg", "/images/events/2025/devfest-uyo-panelist.jpeg", "/images/events/2025/devfest-uyo.jpeg" ],
      link: "https://gdg.community.dev/events/details/google-gdg-uyo-presents-devfest-uyo-2025/",
    },
    {
      event: "Google Developer Festival (DevFest Eket)",
      location: "Eket, Nigeria",
      year: 2025,
      topic: "Community Building and Tech Leadership",
      type: "Organizer",
      photos: ["/images/events/2025/devfest-eket-organizer.jpeg", "/images/events/2025/devfest-eket-organizer1.jpeg"],
      link: "https://gdg.community.dev/events/details/google-gdg-eket-presents-devfest-eket-2025-building-safe-secure-amp-scalable-solutions/",
    },
    {
      event: "Women Techmakers IWD Eket",
      location: "Eket, Nigeria",
      year: 2025,
      topic: "Empowering Women in Tech",
      type: "Speaker & Organizer",
      photos: ["/images/events/2025/wtm-iwd-eket-speaker & organizer.jpeg", "/images/events/2025/iwd-eket-speakers-organizers.jpeg"],
      link: "https://gdg.community.dev/events/details/google-gdg-eket-presents-iwd-eket-2/",
    },
    {
      event: "Women Techmakers Uyo (IWD)",
      location: "Uyo, Nigeria",
      year: 2025,
      topic: "Keynote Address & Women in Tech",
      type: "Keynote Speaker",
      photos: [
        "/images/events/2025/iwd-uyo-keynote-speaker1.jpeg",
        "/images/events/2025/iwd-uyo-keynote-speaker2.jpeg",
        "/images/events/2025/iwd-uyo-keynote-speaker.jpeg",
      ],
      link: "https://gdg.community.dev/events/details/google-gdg-uyo-presents-international-womens-day-2025-wtm-uyo/",
    },
    {
      event: "Digital Career Workshop",
      location: "Nigeria",
      year: 2025,
      topic: "Building a Digital Career",
      type: "Speaker",
      photos: ["/images/events/2025/digital-career-speaker.jpeg"],
      link: "https://www.linkedin.com/posts/activity-7310978943082225664-jlMl",
    },
    {
      event: "Dominating in Tech - RCCG",
      location: "Nigeria",
      year: 2025,
      topic: "Excelling in Technology",
      type: "Speaker",
      photos: ["/images/events/2025/dominating-in-tech-rccg-speaker.jpg"],
      link: "",
    },
    {
      event: "Monetizing Tech Skills through Open Source & Freelancing - Women in Defi",
      location: "Nigeria",
      year: 2025,
      topic: "How to Monetize Open Source Contributions",
      type: "Speaker",
      photos: ["/images/events/2025/monetizing-open-source-speaker.jpeg"],
      link: "https://www.youtube.com/watch?v=xmLQci3zQcQ",
    },
    {
      event: "Akwa Ibom State University Panel (10x Better Event)",
      location: "Akwa Ibom, Nigeria",
      year: 2025,
      topic: "Tech Career Panel Discussion",
      type: "Panelist",
      photos: [
        "/images/events/2025/penel aksu 10x better event.jpeg",
        "/images/events/2025/akwa ibom state university-panelist.jpeg",
      ],
      link: "",
    },
    // 2024 Events
    {
      event: "Ethereum Devcon 7 SEA",
      location: "Bangkok, Thailand",
      year: 2024,
      topic: "Native Implementation of Ephemery Testnet on Besu and Teku Client",
      type: "Speaker",
      photos: ["/images/events/2024/efdevcon-2025.jpeg", "/images/events/2024/efdevcon-epf-coordinators.jpeg", "/images/events/2024/efdevcon-epf-mentors.jpeg", "/images/events/2024/jesse-base-devcon.JPG"],
      link: "https://www.youtube.com/watch?v=eciNYIzb7gE/",
    },
    {
      event: "Cartesi Podcast",
      location: "Virtual",
      year: 2024,
      topic: "Building with Cartesi",
      type: "Speaker",
      photos: ["/images/events/2025/cartesi-podcast-speaker.jpeg"],
      link: "https://www.youtube.com/watch?v=9tpnnk1_zUg",
    },
    {
      event: "Ethereum Frontiers",
      location: "Nairobi, Kenya",
      year: 2024,
      topic: "Open Permissionless Internet Economy Across Africa",
      type: "Participant",
      photos: ["/images/events/2024/ethereum-fronteirs-participant.jpeg", "/images/events/2024/ethereum-frontiers-nairobi.jpeg", "/images/events/2024/ethereum-fronteirs.png"],
      link: "https://borderless.africa/",
    },
    {
      event: "Devcon Extended Akwa Ibom",
      location: "Akwa Ibom, Nigeria",
      year: 2024,
      topic: "Ethereum Devcon Extended Event",
      type: "Organizer",
      photos: ["/images/events/2024/devcon-extended-akwaibom.jpeg", "/images/events/2024/devcon-extended-akwaibom-1.jpeg"],
      link: "https://luma.com/f1qzse9g",
    },
    {
      event: "Google Developer Festival (DevFest Eket)",
      location: "Eket, Nigeria",
      year: 2024,
      topic: "Keynote - Responsible AI",
      type: "Keynote Speaker | Organizer",
      photos: ["/images/events/2024/devfest-eket-2024.jpeg", "/images/events/2024/devfest-eket-2024-1.jpeg"],
      link: "https://gdg.community.dev/events/details/google-gdg-eket-presents-devfest-eket-2024/",
    },
    {
      event: "Women Techmakers - Experience AI",
      location: "Nigeria",
      year: 2024,
      topic: "AI and Machine Learning",
      type: "Organizer",
      photos: ["/images/events/2024/wtm-experience-ai-speaking.jpeg", "/images/events/2024/wtm-experience-ai-1.jpeg"],
      link: "https://gdg.community.dev/events/details/google-gdg-eket-presents-experience-ai/",
    },
    {
      event: "Cartesi Onsite Workshop",
      location: "Nigeria",
      year: 2024,
      topic: "Building with Cartesi Blockchain",
      type: "Organizer",
      photos: ["/images/events/2024/cartesi-onsite-workshop-organizer.jpeg", "/images/events/2024/cartesi-workshop-organizer.jpg", "/images/events/2024/cartesi-workshop-organizer1.jpeg"],
      link: "https://luma.com/Cartesi_Akwa_Ibom",
    },
    {
      event: "Intro to Cartesi - Web3Ladies",
      location: "Nigeria",
      year: 2024,
      topic: "Introduction to Cartesi Blockchain",
      type: "Speaker",
      photos: ["/images/events/2024/intro-to-cartesi-web3ladies-speaker.jpeg"],
      link: "https://www.web3ladies.com/",
    },
    {
      event: "Leveraging AI in Business",
      location: "Nigeria",
      year: 2024,
      topic: "How to Leverage AI in Business",
      type: "Speaker",
      photos: ["/images/events/2024/leveraging-ai-in-business-speaker.jpeg"],
      link: "",
    },
    {
      event: "Dominating the Digital Space",
      location: "Nigeria",
      year: 2024,
      topic: "Digital Skills and Career Growth",
      type: "Speaker",
      photos: ["/images/events/2024/dominating the digital space-speaker.jpeg"],
      link: "",
    },
    {
      event: "Python Uyo Meetup - The Future of Python",
      location: "Uyo, Nigeria",
      year: 2024,
      topic: "The Future of Python",
      type: "Speaker",
      photos: ["/images/events/2023/the-future-of-python-speaker.jpeg", "/images/events/2024/python-uyo-meetup-speaker.jpeg", "/images/events/2024/python-uyo-meetup-audience.jpeg"],
      link: "",
    },
    {
      event: "Career Development Workshop",
      location: "Nigeria",
      year: 2024,
      topic: "Career Development in Tech",
      type: "Organizer",
      photos: ["/images/events/2024/career-development-organizer.jpg"],
      link: "",
    },
    {
      event: "Django Girls Akwa Ibom",
      location: "Akwa Ibom, Nigeria",
      year: 2024,
      topic: "Teaching Women Web Development with Django",
      type: "Organizer",
      photos: ["/images/events/2024/django-girls-workshop.jpg", "/images/events/2024/django_girls_rectangle.webp"],
      link: "https://djangogirls.org/en/eket/",
    },
    {
      event: "Web3Ladies Akwa Ibom",
      location: "Akwa Ibom, Nigeria",
      year: 2024,
      topic: "Empowering Women in Web3",
      type: "Speaker",
      photos: ["/images/events/2024/web3ladies-akwaibom.jpeg"],
      link: "https://www.web3ladies.com/",
    },
    {
      event: "Women in DeFi",
      location: "Nigeria",
      year: 2024,
      topic: "Women in Decentralized Finance",
      type: "Speaker",
      photos: ["/images/events/2024/women-in-defi.jpeg"],
      link: "https://x.com/womenindefi_org/status/1778066793099071582",
    },
    // 2023 Events
    {
      event: "Google Developer Festival (DevFest Owerri)",
      location: "Imo State, Nigeria",
      year: 2023,
      topic: "Building For the Next Billion Web3 Users",
      type: "Speaker",
      photos: ["/images/events/2023/devfest-owrri-speaker.jpeg"],
      link: "https://gdg.community.dev/events/details/google-gdg-owerri-presents-devfest-owerri-2023/",
    },
    {
      event: "Google Developer Festival (DevFest Eket)",
      location: "Eket, Nigeria",
      year: 2023,
      topic: "Keynote Address",
      type: "Organizer",
      photos: ["/images/events/2023/devfest-eket-organizer.jpeg"],
      link: "https://gdg.community.dev/events/details/google-gdg-eket-presents-devfest-eket-2023/",
    },
    {
      event: "Google Developer Festival (DevFest Aba)",
      location: "Aba, Nigeria",
      year: 2023,
      topic: "Web3 Development",
      type: "Speaker",
      photos: ["/images/events/2023/devfest-aba-2023-speaker.jpeg", "/images/events/2023/devfest-aba-group-photo.jpeg"],
      link: "https://gdg.community.dev/events/details/google-gdg-aba-presents-devfest-aba-2023/",
    },
    {
      event: "Google Developer Festival (DevFest Calabar)",
      location: "Calabar, Nigeria",
      year: 2023,
      topic: "Blockchain Development",
      type: "Speaker",
      photos: ["/images/events/2023/devfest-calabar-speaker.jpeg"],
      link: "https://gdg.community.dev/events/details/google-gdg-calabar-presents-devfest-2023-calabar/",
    },
    {
      event: "GDSC AKSU",
      location: "Akwa Ibom, Nigeria",
      year: 2023,
      topic: "Tech Career Development",
      type: "Speaker",
      photos: ["/images/events/2023/gdsc-aksu-speaker.jpeg"],
      link: "",
    },
    // 2022 Events
    {
      event: "Google Developer Festival (DevFest Eket)",
      location: "Eket, Nigeria",
      year: 2022,
      topic: "Keynote Address",
      type: "Keynote Speaker | Organizer",
      photos: ["/images/events/2022/devfest-eket-1.jpeg", "/images/events/2022/devfest-eket-2.jpeg"],
      link: "https://gdg.community.dev/events/details/google-gdg-eket-presents-devfest-eket-2022/",
    },
    {
      event: "Women Techmakers IWD Eket",
      location: "Eket, Nigeria",
      year: 2022,
      topic: "Progress not Perfection",
      type: "Keynote Speaker | Organizer",
      photos: ["/images/events/2022/wtm-eket-keynote-speaker.jpg", "/images/events/2022/wtm-iwd-organizer.jpg"],
      link: "https://gdg.community.dev/events/details/google-gdg-eket-presents-iwd-eket-1/",
    },
    // 2021 Events
    {
      event: "Google Developer Festival (DevFest Eket)",
      location: "Eket, Nigeria",
      year: 2021,
      topic: "Introduction to Algorand Blockchain",
      type: "Co-Speaker & Organizer",
      photos: ["/images/events/2021/devfest-eket-2021.jpeg", "/images/events/2021/devfest-eket-2021-1.jpeg", "/images/events/2021/devfest-eket-2021-speaker.jpeg", "/images/events/2021/devfest-eket-2021-organizer.jpg", "/images/events/2021/devfest-eket-organizer.jpeg"],
      link: "https://gdg.community.dev/events/details/google-gdg-eket-presents-devfest-eket-2021/",
    },
    // 2020 Events
    {
      event: "Open Source Festival (OSCAFest)",
      location: "Lagos, Nigeria",
      year: 2020,
      topic: "Open Source and Python",
      type: "Panelist",
      photos: ["/images/events/2020/oscafest-panel-1.jpeg", "/images/events/2020/oscafest-2020.jpeg", "/images/events/2020/oscafest-2020.jpg", "/images/events/2020/oscafest-python-group-photos.jpg"],
      link: "https://festival.oscafrica.org/",
    },
    {
      event: "Excelling in Outreachy - She Code Africa",
      location: "Virtual",
      year: 2020,
      topic: "How to Excel in Outreachy Internship",
      type: "Speaker",
      photos: ["/images/events/2020/excelling-in-outreachy-shecodeafrica-speaker.jpeg"],
      link: "https://shecodeafrica.org/",
    },
    {
      event: "Youth Conference",
      location: "Nigeria",
      year: 2020,
      topic: "Tech and Youth Empowerment",
      type: "Speaker",
      photos: ["/images/events/2020/Youth-conference-speaker.jpg"],
      link: "",
    },
    {
      event: "Python and Open Source Workshop",
      location: "Nigeria",
      year: 2020,
      topic: "Python and Open Source Development",
      type: "Organizer",
      photos: ["/images/events/2020/python-and-opensource-organizer.jpeg", "/images/events/2020/the-why-of-python-organizer.jpeg"],
      link: "",
    },
    {
      event: "Talk About Community",
      location: "Nigeria",
      year: 2020,
      topic: "Building Tech Communities",
      type: "Organizer",
      photos: ["/images/events/2020/talk-about-community-organizer.jpg"],
      link: "",
    },
    // 2019 Events
    {
      event: "PyCon Africa",
      location: "Accra, Ghana",
      year: 2019,
      topic: "Python Africa Annual Conference",
      type: "Participant",
      photos: ["/images/events/2019/pycon-africa.jpg"],
      link: "https://africa.pycon.org/2019/",
    },
    {
      event: "PyCon Abuja",
      location: "Abuja, Nigeria",
      year: 2019,
      topic: "User Centered Design, Refactoring UI",
      type: "Speaker",
      photos: ["/images/events/2019/pycon-2019-3.jpeg", "/images/events/2019/pycon-2019-1.jpeg", "/images/events/2019/pycon-2019-2.jpeg"],
      link: "https://ng.pycon.org/",
    },
    {
      event: "Google Developer Festival (DevFest Uyo)",
      location: "Uyo, Nigeria",
      year: 2019,
      topic: "Rest in Peace, Integrating Apollo GrapQL in Android",
      type: "Speaker",
      photos: ["/images/events/2019/Devfest uyo.jpg"],
      link: "https://gdg.community.dev/events/details/google-gdg-uyo-presents-devfest-uyo-2019/",
    },
    {
      event: "Peek into Google",
      location: "Eket, Nigeria",
      year: 2019,
      topic: "Google Technologies Overview",
      type: "Organizer",
      photos: ["/images/events/2019/peek-into-google-organizer.jpeg", "/images/events/2019/peek-into-google-organizer-2.jpeg"],
      link: "https://gdg.community.dev/gdg-eket/",
    },
    {
      event: "Python Abia Meetup",
      location: "Abia, Nigeria",
      year: 2019,
      topic: "Talk about community",
      type: "Speaker",
      photos: ["/images/events/2019/ashpot-aba-tech-community-talkspeaker.jpg"],
      link: "https://pythonabia.org.ng/",
    },
    {
      event: "Scratch Educators Meetup",
      location: "Akwa Ibom, Nigeria",
      year: 2019,
      topic: "Teaching programming to young learners using Scratch",
      type: "Organizer",
      photos: ["/images/events/2019/scratch-meetup-organizer.jpg"],
      link: "https://scratch.mit.edu/",
    },
    // 2018 Events
    {
      event: "Django Girls Eket Workshop",
      location: "Eket, Nigeria",
      year: 2018,
      topic: "Organizing and coaching women in web development with Django",
      type: "Organizer",
      photos: ["/images/events/2018/django-girls-eket-organizer.jpeg", "/images/events/2018/django-girls-workshop-organozer.jpeg", "/images/events/2018/django-girls-workshop-eket.jpeg", "/images/events/2018/django-girls-workshop.jpeg", "/images/events/2018/django-girls-eket3.jpeg"],
      link: "https://djangogirls.org/en/eket2/",
    },
    {
      event: "Sheistechy Workshop",
      location: "Eket, Nigeria",
      year: 2018,
      topic: "Tech workshop for secondary school girls",
      type: "Organizer",
      photos: ["/images/events/2018/sheistechy-workshop-organizer.webp"],
      link: "https://medium.com/@agatevureglory",
    },
    {
      event: "Google Developer Festival (DevFest Uyo)",
      location: "Uyo, Nigeria",
      year: 2018,
      topic: "Recognize Text in Images using ML Kit",
      type: "Speaker",
      photos: ["/images/events/2018/devfest-uyo-recognize-text-in-image-ml-speaker.webp"],
      link: "https://gdg.community.dev/gdg-uyo/",
    },
    {
      event: "PyCon Nigeria",
      location: "Lagos, Nigeria",
      year: 2018,
      topic: "Python Developer Conference",
      type: "Volunteer",
      photos: ["/images/events/2018/pycon-lagos.jpg", "/images/events/2018/pycon-lagos.webp"],
      link: "https://ng.pycon.org/",
    },
    {
      event: "Python Akwa Ibom Meetup",
      location: "Akwa Ibom, Nigeria",
      year: 2018,
      topic: "Python programming workshop for local developers",
      type: "Organizer",
      photos: ["/images/events/2018/python-meetup-organizer.jpeg"],
      link: "https://medium.com/@agatevureglory",
    },
    {
      event: "Women Techmakers IWD Uyo",
      location: "Uyo, Nigeria",
      year: 2018,
      topic: "International Women's Day Panel",
      type: "Panelist",
      photos: ["/images/events/2018/panelist-iwd-uyo.png","/images/events/2018/iwd uyo panelist.webp"],
      link: "https://gdg.community.dev/events/details/google-gdg-uyo-presents-women-techmakers-uyo-iwd-2018-celebration/",
    },
    {
      event: "Ladies in Tech Monrovia",
      location: "Monrovia, Liberia",
      year: 2018,
      topic: "Empowering Women in Technology",
      type: "Speaker",
      photos: ["/images/events/2018/ladies-in-tech-monrovia-speaker.jpeg"],
      link: "",
    },
    {
      event: "Scratch Workshop Eket",
      location: "Eket, Nigeria",
      year: 2018,
      topic: "Teaching Kids to Code with Scratch",
      type: "Organizer",
      photos: ["/images/events/2018/scratch-workshop-eket-organizer.jpeg", "/images/events/2018/scratch-meetup.jpeg"],
      link: "https://scratch.mit.edu/",
    },
    {
      event: "Andela Learning Community",
      location: "Nigeria",
      year: 2018,
      topic: "Facilitating developer learning and growth",
      type: "Facilitator",
      photos: ["/images/events/2018/andela-learning-community-facilitator.webp"],
      link: "https://andela.com/",
    },
    // 2017 Events
    {
      event: "DevFest Aba",
      location: "Aba, Nigeria",
      year: 2017,
      topic: "Google Developer Festival",
      type: "Participant",
      photos: ["/images/events/2017/devfest-aba-participant.jpg"],
      link: "https://gdg.community.dev/events/details/google-gdg-aba-presents-gdg-devfest-se-2017-aba/",
    },
    {
      event: "Django Girls Delta, Effurun Workshop",
      location: "Effurun, Nigeria",
      year: 2017,
      topic: "Coaching women in web development with Django",
      type: "Coach",
      photos: ["/images/events/2017/django-girls-coach.jpg"],
      link: "https://djangogirls.org/en/delta1/",
    },
  ],

  awards: [
    {
      title: "Ethereum Foundation Devcon SEA Scholarship",
      year: "2024",
      significance: "Competitive international scholarship for protocol contributors",
      evidence: [
        { photo: "/images/awards/epf-devcon-scholarship.png", 
          link: "" },
      ],
    },
    {
      title: "Ethereum Protocol Contributor Badge",
      year: "2024",
      significance: "Competitive badge for protocol contributors",
      evidence: [
        { photo: "/images/awards/ethereum-contributor-badge.jpeg", 
          link: "https://github.com/ethereum/ethereum-org-website/pull/13870#issuecomment-2427157500" },
      ],
    },
    {
      title: "Ethereum Protocol Fellowship Badge",
      year: "2024",
      significance: "Competitive badge for fellows",
      evidence: [
        { photo: "/images/awards/epf-badge.png", 
          link: "https://hackmd.io/@gconnect/BJRx9D7Z1l?utm_source=preview-mode&utm_medium=rec" },
      ],
    },
    {
      title: "Cartesi Dev Tooling Grant",
      year: "2024",
      significance: "Competitive grant awarded for developer tooling contributions",
      evidence: [
        { photo: "/images/awards/cartesi-grant.png", 
          link: "https://cartesi.io/blog/cartesi-grants-program-wave1/#p-2740767ccc12" },

          { photo: "/images/awards/cartdevkit-cartesi-grant-project.png", 
          link: "https://x.com/agatevureglory/status/1813970835352494189?s=20" },

          { photo: "/images/awards/cartdevkit-cartesi-grant.png", 
          link: "https://x.com/agatevureglory/status/1795495436343812214?s=20" },
      ],
    },
    {
      title: "Google Developer Groups Organizer Community Award",
      year: "2020-Present",
      significance: "Recognition for community leadership and impact",
      evidence: [
        { photo: "/images/awards/gdg-organizer-award.jpg", 
          link: "https://gdg.community.dev/" },
      ],
    },
    {
      title: "Delta State Government Undergraduate Scholarship",
      year: "2010-2012",
      significance: "Merit-based academic scholarship",
      evidence: [
        { photo: "/images/awards/delta-state-undergraduate-scholarship.png",
          link: "" },
      ],
    },
  ],

  hackathonWins: [
    {
      title: "2x Celo Blockchain Hackathon",
      year: "2021",
      project: "",
      evidence: [
        { photo: "/images/awards/celo-hackathon-0.png", link: "" },
        { photo: "/images/awards/celo-hackathon-1.png", link: "" },
        { photo: "/images/awards/celo-hackathon-2.png", link: "" },
      ],
    },
    {
      title: "Cartesi Hackathon - CartesiKit",
      year: "2023",
      project: "CartesiKit",
      evidence: [
        { photo: "/images/awards/cartesi-hackathon-winner-announcement.png", link: "" },
        { photo: "/images/awards/cartesi-cartesikit.png", link: "" },
      ],
    }
  ],

  associations: [
    {
      name: "Ethereum Protocol Fellowship",
      role: "Cohort 5 Fellow",
      significance: "Selective fellowship for Ethereum protocol contributors",
      url: "https://epf.wiki/#/wiki/epf",
    },
    {
      name: "Gitcoin Kernel Fellowship",
      role: "Kb4 Fellow",
      significance: "Selective Web3 builder fellowship",
      url: "https://www.kernel.community/",
    },
    {
      name: "Google Developers Group",
      role: "Organizer",
      significance: "Community leadership role",
      url: "https://gdg.community.dev/",
    },
    {
      name: "Women Techmakers",
      role: "Organizer",
      significance: "Diversity advocacy in tech",
      url: "https://developers.google.com/womentechmakers",
    },
    {
      name: "Institute of Chartered Accountants of Nigeria (ICAN)",
      role: "Member",
      significance: "Professional accounting body membership",
      url: "https://www.icanig.org/",
    },
  ],

  leadershipRoles: [
    {
      role: "Founder, Movve",
      organization: "https://movve.xyz/",
      period: "2024 - Present",
      impact: "Building ride-hailing solution for Africa",
    },
    {
      role: "Founder, Africinnovate",
      organization: "https://africinnovate.com/",
      period: "2020 - Present",
      impact: "African innovation and technology platform",
    },
    {
      role: "Community Lead, GDG & WTM Eket",
      organization: "https://gdg.community.dev/gdg-eket/",
      period: "2024 - Present",
      impact: "Building local Ethereum ecosystem",
    },
    {
      role: "GDG Organizer",
      organization: "Google Developers Group Eket",
      period: "2020 - Present",
      impact: "Organizing developer events and workshops",
    },
    {
      role: "Developer Advocate",
      organization: "Cartesi",
      period: "2024",
      impact: "Developer relations and community growth",
    },
    {
      role: "Facilitator",
      organization: "Andela Learning Community",
      period: "2018",
      impact: "Training next generation of African developers",
    },
    {
      role: "Coach & Organizer",
      organization: "Django Girls",
      period: "Various",
      impact: "Empowering women in Python development",
    },
  ],
};

// WORK EXPERIENCE
export const experience = [
  {
    title: "Backend Engineer (Node.js/NestJS)",
    company: "DuceCRM",
    period: "Sept 2023 – Present",
    type: "current",
    highlights: [
      "Designed core backend architecture using NestJS, PostgreSQL, and Redis",
      "Developed modular user management and RBAC systems",
      "Integrated GraphQL + Apollo Federation, optimizing query performance by 40%",
      "Implemented RabbitMQ message queues for async processing",
      "Collaborated on CI/CD pipelines and AWS containerized deployments",
    ],
    technologies: [
      "NestJS",
      "PostgreSQL",
      "Redis",
      "GraphQL",
      "Apollo",
      "RabbitMQ",
      "AWS",
    ],
  },
  {
    title: "Protocol Engineer",
    company: "Ethereum Protocol Fellowship",
    period: "Jun 2024 – Present",
    type: "current",
    highlights: [
      "Implemented Ephemery testnet for Teku/Besu clients impacting 50K+ developers",
      "Authored protocol documentation increasing developer engagement by 300%",
      "Collaborated with core Ethereum teams on testnet interoperability",
    ],
    technologies: [
      "Ethereum",
      "Java",
      "Kotlin",
      "Consensus Layer",
      "Execution Layer",
    ],
  },
  {
    title: "Frontend Engineer (Gatsby)",
    company: "Algomint (DeFi)",
    period: "May 2022 – Mar 2023",
    type: "past",
    highlights: [
      "Developed decentralized payment systems processing 100K+ transactions",
      "Implemented stable coin swapping feature",
      "Reduced onboarding experience by 70% with smooth UX",
    ],
    technologies: ["Gatsby", "React", "Web3", "DeFi"],
  },
  {
    title: "Technical Writer & Frontend Engineer",
    company: "Surge Women | Algorand Foundation | Celo Blockchain",
    period: "Nov 2021 – May 2022",
    type: "past",
    highlights: [
      "Built NFT marketplace frontend contributing to $2M+ trading volume",
      "Integrated smart contracts via Ethers.js",
      "Created technical documentation reducing developer onboarding by 80%",
    ],
    technologies: ["React", "Ethers.js", "NFT", "Technical Writing"],
  },
  {
    title: "Mobile Developer",
    company: "kodeHauz | Wikimedia Foundation | VisionDev",
    period: "May 2017 – Jun 2021",
    type: "past",
    highlights: [
      "Developed Java and Kotlin Android Apps for integrated multimedia systems",
      "Built Flutter ebook app and POS vending machine app",
      "Made UX improvements on Wikieducation Dashboard",
    ],
    technologies: ["Java", "Kotlin", "Flutter", "Android"],
  },
];

// EDUCATION
export const education = [
  {
    degree: "Masters of Science in Accounting",
    institution: "University of Uyo",
    period: "Oct 2015 - Oct 2017",
    dissertation:
      "Liquidity Management and Firm Value of Quoted Manufacturing Companies in Nigeria",
    adviser: "Dr Etim Osim Etim",
  },
  {
    degree: "Bachelor of Science in Banking and Finance",
    institution: "Delta State University",
    period: "Nov 2008 - Dec 2012",
    honors: "CGPA 3.73",
    dissertation:
      "Application of Budgeting Techniques in Fiscal Institutions in Nigeria",
  },
];

// BLOG/WRITING LINKS
export const blogLinks = {
  medium: "https://medium.com/@agatevureglory",
  substack: "https://substack.com/@agatevureglory",
  algorand: [
    "https://developer.algorand.org/tutorials/using-azure-keyvault-for-wallet-transactions/",
    "https://developer.algorand.org/tutorials/build-algorand-android-smart-contract-using-kotlin/",
  ],
};

// SOCIAL LINKS
export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/glory-agatevure/",
  github: "https://github.com/gconnect",
  twitter: "https://x.com/agatevureglory",
  youtube: "https://www.youtube.com/@agatevureglory",
  instagram: "https://www.instagram.com/agatevureglory/",
  medium: "https://medium.com/@agatevureglory",
  substack: "https://substack.com/@agatevureglory",
};

// COMMUNITIES
export const communities = [
  {
    name: "Africinnovate",
    role: "Founder",
    description:
      "An African innovation and technology platform empowering developers across the continent through resources, mentorship, and community-driven initiatives.",
    url: "https://www.africinnovate.com/",
    logo: "/images/communities/africinnovate.png",
    color: "#00f56b",
  },
  {
    name: "Google Developer Community Eket",
    role: "Community Lead",
    description:
      "Leading the local Google Developer Group chapter, organizing developer events, workshops, and hackathons to grow the tech ecosystem in Eket and surrounding areas.",
    url: "https://gdg.community.dev/gdg-eket/",
    logo: "/images/communities/gdg.png",
    color: "#4285F4",
  },
  {
    name: "Women Techmakers Eket",
    role: "Community Lead",
    description:
      "Championing diversity and inclusion in tech by providing visibility, community, and resources for women in technology through workshops, mentorship, and networking events.",
    url: "https://developers.google.com/womentechmakers",
    logo: "/images/communities/wtm.png",
    color: "#fa3d8c",
  },
  {
    name: "Ethereum AkwaIbom",
    role: "Community Lead",
    description:
      "Building and growing the Ethereum ecosystem in Akwa Ibom State, Nigeria through education, developer workshops, and Web3 awareness initiatives.",
    url: "https://ethereum.org/",
    logo: "/images/communities/ethereum.png",
    color: "#627EEA",
  },
];

// SKILLS/TECHNOLOGIES
export const skills = {
  languages: ["TypeScript", "JavaScript", "Python", "Java", "Kotlin", "Rust", "Solidity"],
  backend: ["NestJS", "Node.js", "Axum", "Springboot", "GraphQL", "REST APIs"],
  frontend: ["React", "Next.js", "Gatsby", "Tailwind CSS"],
  blockchain: ["Ethereum", "Algorand", "Celo", "Base", "Solana"],
  databases: ["PostgreSQL", "Redis", "MongoDB"],
  tools: ["Docker", "GCP", "AWS", "RabbitMQ", "Git", "CI/CD"],
  mobile: ["Android (Java/Kotlin)", "Flutter",],
};

