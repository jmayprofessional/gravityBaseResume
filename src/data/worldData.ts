import type {
  LandmarkConfig,
  LandmarkId,
  Profile,
  ResumeData,
  TownGridConfig,
} from "@/types/world";

export const DEFAULT_CAMERA = {
  position: [64, 62, 76] as [number, number, number],
  target: [10.0, 0.5, -3.5] as [number, number, number],
};

export const TOWN_GRID: TownGridConfig = {
  islandSize: 31.0,
  avenuePositions: [-5.5, 5.5],
  avenueWidth: 2.6,
  blockCenters: {
    "town-hall": [11.0, 0, 10.2],
    "booz-allen-tower": [30.4, 0, -10.5],
    "ai-engineering-lab": [30.4, 0, 2.5],
    "tiag-command-campus": [30.5, 0, -32.1],
    "niwc-innovation-pavilion": [30.5, 0, -22.5],
    "shimano-harbor-pier": [0, 0, 15.8],
    "independent-ai-conservatory": [-11.0, 0, 10.2],
    "sociology-amphitheater": [0, 0, 0],
    "charleston-hockey-arena": [-0.2, 0, -21.2],
    "sullivans-outdoors": [25.4, 0, 15.6],
    "iop-family-cottage": [35.4, 0, 15.6],
    "marion-square-soccer": [0, 0, -11.0],
  },
  parkCenter: [0, 0, -11.0],
  phoneBoothPosition: [4.55, 0, 4.55],
};

export const PROFILE: Profile = {
  name: "Joshua May",
  firstName: "Joshua",
  initials: "JM",
  title: "Full Stack Software Engineer",
  location: "Charleston, SC",
  phone: "803-716-1093",
  email: "jmayprofessional@gmail.com",
  clearance: "U.S. Citizen | Active Public Trust",
  experienceYears: "6+ Years",
  headline:
    "Full Stack Software Engineer bridging federal modernization, resilient architecture, and AI-assisted engineering.",
  bio: [
    "Based in Charleston, South Carolina, I'm a results-driven Full Stack Software Engineer with 6+ years of experience spanning federal healthcare, defense, and enterprise digital commerce.",
    "My work sits at the intersection of hands-on application modernization, scalable software architecture, technical leadership, and AI-assisted engineering—turning complex legacy systems into accessible, maintainable platforms.",
    "Across roles at Booz Allen Hamilton, TIAG, and Shimano North America Fishing, I've led mission-critical system recoveries, engineered 40+ Section 508-compliant components, cut Jira test prep time by over 83% through reusable AI automation, and earned NIWC recognition for disruptive technology innovation.",
  ],
  highlights: [
    "Modernized over 75% of a federal application using 40+ Section 508-compliant components",
    "Reduced Jira test case preparation time by 83%+ (from 30–60 minutes to under 5 minutes)",
    "Cut production defects by 30% through TDD, defect triage, and AI-assisted QA workflows",
    "Earned Naval Information Warfare Center (NIWC) recognition for reusable Vue.js SDK innovation",
  ],
  avatarUrl: "/images/joshua-may-avatar.jpg",
  education: "Bachelor of Arts — Sociology",
};

export const LANDMARKS: LandmarkConfig[] = [
  {
    id: "town-hall",
    order: 1,
    name: "Pineapple Fountain HQ",
    shortLabel: "Joshua May HQ",
    subtitle: "Full Stack Software Engineer · Waterfront Park",
    category: "Overview",
    accentColor: "#EB5E47",
    tintBg: "#FFF3EE",
    position: TOWN_GRID.blockCenters["town-hall"],
    cameraOffset: [16, 13, 18],
    lookAtOffset: [0, 1.8, 0],
    timeframe: "6+ Years Experience",
    roleTitle: "Full Stack Software Engineer",
    organization: "Charleston, SC · Active Public Trust",
    summary:
      "Welcome to Joshua May's Lowcountry software town—anchored by Charleston's iconic Pineapple Fountain on the SE Battery, framed by the Holy City steeples, Mount Pleasant, Daniel Island, Sullivan's Island, and IOP.",
    metrics: [
      { label: "Experience", value: "6+ Yrs" },
      { label: "Test Prep Cut", value: "83%+" },
      { label: "App Modernized", value: "75%+" },
      { label: "Defect Reduction", value: "30%" },
    ],
    sections: [
      {
        heading: "Professional Profile",
        body: "Combines application modernization, software architecture, technical leadership, and AI-assisted engineering to deliver accessible, maintainable software and measurable operational value.",
      },
      {
        heading: "Clearance & Base",
        body: "U.S. Citizen holding an Active Public Trust clearance, rooted in Charleston, SC with a Bachelor of Arts in Sociology.",
      },
    ],
    tags: [
      "React",
      "TypeScript",
      "Java Spring Boot",
      "AI Engineering",
      "Section 508",
      "Public Trust",
    ],
    links: [
      { label: "Email Joshua", href: "mailto:jmayprofessional@gmail.com" },
    ],
  },
  {
    id: "booz-allen-tower",
    order: 2,
    name: "Booz Allen Modernization Tower",
    shortLabel: "Booz Allen Tower",
    subtitle: "Enterprise Modernization & Full Stack Architecture",
    category: "Career",
    accentColor: "#2F6F95",
    tintBg: "#EEF6FA",
    position: TOWN_GRID.blockCenters["booz-allen-tower"],
    cameraOffset: [19, 16, 21],
    lookAtOffset: [0, 3.2, 0],
    timeframe: "Aug 2022 – Present",
    roleTitle: "Software Engineer II",
    organization: "Booz Allen Hamilton",
    summary:
      "Tallest landmark on the peninsula—representing large-scale federal healthcare modernization, reusable React/TypeScript data grids, and Java Spring Boot API architecture.",
    metrics: [
      { label: "508 Components", value: "40+" },
      { label: "App Modernized", value: "75%+" },
      { label: "Team Scale", value: "12 Eng" },
      { label: "Backend Stack", value: "Spring Boot" },
    ],
    sections: [
      {
        heading: "Enterprise Modernization",
        body: "Pioneered adoption of the VA's BIP Component Library, implementing 40+ Section 508-compliant components across over 75% of a federal application and replacing unsupported legacy technology.",
      },
      {
        heading: "Software Architecture",
        body: "Engineered reusable React and TypeScript data table components supporting server-side pagination, filtering, sorting, dynamic columns, and large datasets. Developed Java Spring Boot APIs across controller, service, and repository layers.",
      },
    ],
    tags: [
      "React",
      "TypeScript",
      "Java",
      "Spring Boot",
      "MUI",
      "USWDS",
      "Section 508",
      "WCAG",
    ],
  },
  {
    id: "ai-engineering-lab",
    order: 3,
    name: "Spec-Driven AI Lab",
    shortLabel: "Spec-Driven AI Lab",
    subtitle: "AI Engineering, Automation & Quality Leadership",
    category: "Innovation",
    accentColor: "#E09A2B",
    tintBg: "#FFF8EB",
    position: TOWN_GRID.blockCenters["ai-engineering-lab"],
    cameraOffset: [17, 13, 18],
    lookAtOffset: [0, 2.2, 0],
    timeframe: "Aug 2022 – Present",
    roleTitle: "Software Engineer II — AI & Quality Lead",
    organization: "Booz Allen Hamilton",
    summary:
      "A sunlit studio loft crowned with an orbiting neural crest—dedicated to Spec-Driven Development (SDD), reusable AI automation, TDD quality engineering, and mentoring a 12-engineer team.",
    metrics: [
      { label: "Jira Prep Saved", value: "83%+" },
      { label: "Prep Speed", value: "30–60m → <5m" },
      { label: "Defects Reduced", value: "30%" },
      { label: "Civil Tech Demo", value: "~50 Pros" },
    ],
    sections: [
      {
        heading: "AI Engineering & Workflow Automation",
        body: "Led early adoption of enterprise Spec-Driven Development (SDD), partnering with tool developers to identify capability gaps and incorporate actionable improvements into contract-wide tooling. Reduced Jira test case preparation time by over 83%, from 30–60 minutes to under five minutes, demonstrated to ~50 Civil Tech professionals and adopted beyond the immediate project.",
      },
      {
        heading: "Quality Engineering & Mentorship",
        body: "Reduced production defects by 30% through test-driven development and defect triage. Mentored developers within a 12-engineer team and championed standards via code reviews, demos, published articles, and repository-specific GitHub Copilot instructions.",
      },
    ],
    tags: [
      "Spec-Driven Dev",
      "GitHub Copilot",
      "Context Engineering",
      "Prompt Engineering",
      "Jest",
      "TDD",
      "React Testing Library",
    ],
  },
  {
    id: "tiag-command-campus",
    order: 4,
    name: "DVEIVR Recovery Campus",
    shortLabel: "DVEIVR Campus",
    subtitle: "Mission-Critical Defense & Veterans Registry Lead",
    category: "Career",
    accentColor: "#5465B8",
    tintBg: "#F1F3FC",
    position: TOWN_GRID.blockCenters["tiag-command-campus"],
    cameraOffset: [18, 14, 19],
    lookAtOffset: [0, 2.1, 0],
    timeframe: "Sep 2021 – Aug 2022",
    roleTitle: "Technical Lead",
    organization: "The Informatics Applications Group (TIAG)",
    summary:
      "Twin-wing federal command campus honoring the turnaround of the Defense Veterans Eye Injury and Vision Registry (DVEIVR) after a prior contractor delivery failure.",
    images: [
      {
        src: "/images/dveivr/dveivr-registry-overview.png",
        alt: "DVEIVR registry overview describing data collection, research access, and military eye-care support",
        caption: "DVEIVR registry and research overview",
      },
      {
        src: "/images/dveivr/disruptive-tech-awards-2023.jpg",
        alt: "2023 Disruptive Tech Award winners announcement listing the SDK Software Development Toolkit for NIWC and DHA",
        caption: "2023 Disruptive Tech Award recognition",
      },
    ],
    metrics: [
      { label: "Platform", value: "DVEIVR" },
      { label: "Impact", value: "Congressional" },
      { label: "Scope", value: "Full Recovery" },
      { label: "Outcome", value: "New Work Won" },
    ],
    sections: [
      {
        heading: "Mission-Critical Recovery",
        body: "Led restoration of the Defense Veterans Eye Injury and Vision Registry (DVEIVR), rebuilding critical research capabilities supporting congressional budget decisions following an unsuccessful contractor delivery.",
      },
      {
        heading: "Project Leadership & Transformation",
        body: "Directed development priorities, architecture, sprint planning, junior developer mentorship, and government stakeholder engagement—restoring customer confidence and contributing to additional contract work.",
      },
    ],
    tags: [
      "Technical Leadership",
      "Architecture",
      "Sprint Planning",
      "DVEIVR",
      "Mentorship",
      "Stakeholder Trust",
    ],
  },
  {
    id: "niwc-innovation-pavilion",
    order: 5,
    name: "NIWC Innovation Pavilion",
    shortLabel: "NIWC Pavilion",
    subtitle: "Award-Winning DoD SDK & Full Stack Delivery",
    category: "Career",
    accentColor: "#3D7A5E",
    tintBg: "#EEF7F2",
    position: TOWN_GRID.blockCenters["niwc-innovation-pavilion"],
    cameraOffset: [17, 13, 18],
    lookAtOffset: [0, 2.0, 0],
    timeframe: "Apr 2020 – Sep 2021",
    roleTitle: "Junior Developer",
    organization: "The Informatics Applications Group (TIAG)",
    summary:
      "Modernist coastal pavilion spotlighting reusable Vue.js SDK architecture that accelerated DoD documentation portals and earned formal NIWC innovation recognition.",
    metrics: [
      { label: "Recognition", value: "NIWC Award" },
      { label: "SDK Stack", value: "Vue.js" },
      { label: "Languages", value: "React / Java / C#" },
      { label: "Domain", value: "DoD Systems" },
    ],
    sections: [
      {
        heading: "Software Innovation (NIWC Recognition)",
        body: "Contributed to a reusable Vue.js SDK accelerating DoD documentation website development, earning team recognition from the Naval Information Warfare Center (NIWC) for disruptive technology innovation.",
      },
      {
        heading: "Full Stack Development",
        body: "Developed and maintained reusable application features using React, Java, and C# in support of Department of Defense software initiatives.",
      },
    ],
    tags: ["Vue.js", "React", "Java", "C#", "REST APIs", "NIWC"],
  },
  {
    id: "shimano-harbor-pier",
    order: 6,
    name: "Shimano Harbor Pier",
    shortLabel: "Shimano Pier",
    subtitle: "7 North American Sites & 18+ Retail Field Studies",
    category: "Career",
    accentColor: "#2FA4C4",
    tintBg: "#EDF9FC",
    position: TOWN_GRID.blockCenters["shimano-harbor-pier"],
    cameraOffset: [17, 12, 18],
    lookAtOffset: [0, 1.4, 0.8],
    timeframe: "Jan 2017 – Apr 2020",
    roleTitle: "Digital Business Coordinator",
    organization: "Shimano North America Fishing",
    summary:
      "A Lowcountry coastal boardwalk jutting into Charleston Harbor—celebrating digital product leadership across Shimano, G.Loomis, and PowerPro.",
    images: [
      {
        src: "/images/shimano/on-the-water.jpg",
        alt: "Joshua on a fishing trip wearing Shimano gear with a bird perched on his finger",
        caption: "A day on the water",
      },
      {
        src: "/images/shimano/icast-team.jpg",
        alt: "Joshua and colleagues celebrating together at an American Sportfishing Association event",
        caption: "An ICAST team celebration",
      },
      {
        src: "/images/shimano/retailer-conversation.jpg",
        alt: "Joshua at a Shimano booth discussing fishing equipment with attendees",
        caption: "Connecting with retailers at a Shimano trade show",
      },
    ],
    metrics: [
      { label: "Websites Managed", value: "7 Sites" },
      { label: "Field Research", value: "18+ Retailers" },
      { label: "Brands", value: "3 Flagships" },
      { label: "Focus", value: "B2B & Launches" },
    ],
    sections: [
      {
        heading: "Digital Product Management",
        body: "Managed seven North American websites across Shimano, G.Loomis, and PowerPro, coordinating modernization, design, product launches, and international development partnerships.",
      },
      {
        heading: "Customer & Dealer Experience",
        body: "Conducted field research and platform onboarding across 18+ retail locations, informing B2B modernization that streamlined dealer ordering, warranty claims, inventory visibility, and digital asset distribution.",
      },
    ],
    tags: [
      "Digital Product Mgmt",
      "B2B Modernization",
      "Field Research",
      "Shimano",
      "G.Loomis",
      "PowerPro",
    ],
  },
  {
    id: "independent-ai-conservatory",
    order: 7,
    name: "Agentic AI Conservatory",
    shortLabel: "AI Conservatory",
    subtitle: "LangChain, LangGraph, RAG & Full Stack Matrix",
    category: "Innovation",
    accentColor: "#2E8B70",
    tintBg: "#ECF8F4",
    position: TOWN_GRID.blockCenters["independent-ai-conservatory"],
    cameraOffset: [17, 13, 18],
    lookAtOffset: [0, 1.9, 0],
    timeframe: "Independent R&D · Full Stack",
    roleTitle: "Independent AI & Full Stack Engineering",
    organization: "Personal R&D & Technical Competencies",
    summary:
      "An arched glass conservatory cultivating interconnected agentic workflows—housing Joshua's independent Python, LangGraph, LLM, and RAG work alongside his 5-domain technical matrix.",
    metrics: [
      { label: "Agent Stack", value: "LangChain & AWS Strands" },
      { label: "Retrieval", value: "RAG + LLMs" },
      { label: "Frontend", value: "React / TS" },
      { label: "Delivery", value: "Harness / Jenkins" },
    ],
    sections: [
      {
        heading: "Independent AI Development",
        body: "Hands-on exploration and architecture with Python, LangChain, LangGraph, LLM Integration, and Retrieval-Augmented Generation (RAG) workflows alongside Reusable AI Skills and Context Engineering.",
      },
      {
        heading: "End-to-End Engineering Stack",
        body: "Frontend (React, TypeScript, JavaScript, Vue.js, MUI, USWDS, Section 508, WCAG) · Backend (Java, Spring Boot, Node.js, SQL, C#, REST APIs, GraphQL) · Quality & Delivery (Jest, React Testing Library, TDD, Git, Harness, Jenkins, Agile).",
      },
    ],
    tags: [
      "Python",
      "LangChain",
      "LangGraph",
      "RAG",
      "GraphQL",
      "Node.js",
      "SQL",
      "Harness",
      "Jenkins",
    ],
  },
  {
    id: "sociology-amphitheater",
    order: 8,
    name: "Charleston Commons",
    shortLabel: "Charleston Commons",
    subtitle: "B.A. Sociology · Accessibility · Technical Mentorship",
    category: "Roots",
    accentColor: "#D46B43",
    tintBg: "#FFF2EC",
    position: TOWN_GRID.blockCenters["sociology-amphitheater"],
    cameraOffset: [17, 13, 18],
    lookAtOffset: [0, 1.8, 0],
    timeframe: "Foundation & Community",
    roleTitle: "Education, Empathy & Leadership",
    organization: "B.A. Sociology · Charleston, SC",
    summary:
      "An open-air Lowcountry amphitheater highlighting how a Sociology foundation shapes accessible software, field research, and inclusive engineering mentorship.",
    metrics: [
      { label: "Degree", value: "B.A. Sociology" },
      { label: "Accessibility", value: "508 / WCAG" },
      { label: "Team Mentored", value: "12 Engineers" },
      { label: "Home Base", value: "Charleston, SC" },
    ],
    sections: [
      {
        heading: "Human-Centered Engineering",
        body: "A Bachelor of Arts in Sociology grounds every technical decision in real human behavior—from Section 508 and WCAG accessibility for veterans to on-site retail onboarding across 18+ dealers.",
      },
      {
        heading: "Community & Standards",
        body: "Active mentor across a 12-engineer team, presenter to ~50 Civil Tech peers, and author of published articles and repository-specific GitHub Copilot instructions.",
      },
    ],
    tags: [
      "B.A. Sociology",
      "Section 508",
      "WCAG",
      "Mentorship",
      "Technical Demos",
      "Agile",
    ],
  },
  {
    id: "charleston-hockey-arena",
    order: 9,
    name: "Charleston Ice Palace",
    shortLabel: "Charleston Ice Palace",
    subtitle: "Ice Hockey, Hockey Data Dashboards, Hockey Analytics",
    category: "Lifestyle",
    accentColor: "#2F6F95",
    tintBg: "#EEF6FA",
    position: TOWN_GRID.blockCenters["charleston-hockey-arena"],
    cameraOffset: [16, 13, 17],
    lookAtOffset: [0, 1.8, 0],
    timeframe: "Hobbies & Analytics",
    roleTitle: "Player & Hockey Analytics Enthusiast",
    organization: "Charleston Peninsula Arena",
    summary:
      "A legendary barn with two sheets of ice, home to epic beer league hockey games in North Charleston. An ancient roof reveals the two ice sheets below—celebrating a love for playing hockey and fueling my interest in hockey analytics.",
    images: [
      {
        src: "/images/hockey/beer-league-video-review.png",
        alt: "Hockey video analytics dashboard showing clip review, player targeting, and verified play-by-play events",
        caption: "Beer league video analysis tracker",
      },
      {
        src: "/images/hockey/puck-norris-league-champions.jpg",
        alt: "Joshua celebrating a Puck Norris league championship while raising the trophy over his head",
        caption: "League champions — Puck Norris",
      },
      {
        src: "/images/hockey/trash-pandas-league-champions.jpg",
        alt: "Joshua celebrating with the Trash Pandas after a league championship while holding the team trophy",
        caption: "League champions — Trash Pandas",
      },
    ],
    metrics: [
      { label: "On the Ice", value: "Hockey" },
      { label: "Side Lab", value: "Analytics" },
      { label: "Models", value: "xG & Shots" },
      { label: "Arena", value: "North Charleston" },
    ],
    sections: [
      {
        heading: "Playing Hockey",
        body: "Nothing beats lacing up the skates with the boys for some super late beer league hockey, wheel, snipe, celly!",
      },
      {
        heading: "Dabbling in Hockey Analytics",
        body: "Off the ice, I enjoy exploring AI-powered hockey analytics: breaking down shot charts, expected goals (xG), possession trends, and turning raw play-by-play data into clear visual stories. I've built a few hockey analytics dashboards using Python and various libraries to help me visualize and analyze hockey data, and I'm always looking for ways to improve my skills in this area.",
      },
    ],
    tags: [
      "Ice Hockey",
      "Hockey Analytics",
      "xG & Shot Maps",
      "Data Visualization",
      "Python",
    ],
  },
  {
    id: "sullivans-outdoors",
    order: 10,
    name: "Sullivan's Lighthouse & Trails",
    shortLabel: "Sullivan's Outdoors",
    subtitle: "Outdoors, Kayaking & Coastal Nature · Sullivan's Island",
    category: "Lifestyle",
    accentColor: "#3D7A5E",
    tintBg: "#EEF7F2",
    position: TOWN_GRID.blockCenters["sullivans-outdoors"],
    cameraOffset: [14, 11, 15],
    lookAtOffset: [0, 1.4, 0],
    timeframe: "Outdoors & Coast",
    roleTitle: "Coastal Trails & Water Enthusiast",
    organization: "Sullivan's Island, SC",
    summary:
      "Sullivan's Island's iconic black-and-white lighthouse and marsh boardwalk—representing time spent outdoors exploring Lowcountry creeks, coastal trails, and recharging at Home Team BBQ.",
    images: [
      {
        src: "/images/sullivan/staring-down-a-fish.png",
        alt: "Joshua holding a fish close to the camera while fishing on Lowcountry water",
        caption: "A Lowcountry fishing catch",
      },
    ],
    metrics: [
      { label: "Activity", value: "Home Team BBQ" },
      { label: "Water", value: "Fishing" },
      { label: "Landmark", value: "Dun Leaveys" },
      { label: "Island", value: "Sullivan's" },
    ],
    sections: [
      {
        heading: "Time Outdoors",
        body: "Spending time outside in Charleston's coastal air fishing tidal creeks, duck hunting, and ripping my little jon boat around with the family.",
      },
      {
        heading: "Sullivan's Island Landmark",
        body: "Anchored by the distinct triangular Charleston Light and breezy dune trails just across the Ben Sawyer Bridge from Mount Pleasant.",
      },
    ],
    tags: ["Home Team BBQ", "Fishing", "Dun Leaveys", "Sullivan's"],
  },
  {
    id: "iop-family-cottage",
    order: 11,
    name: "IOP Family Beach & Murphy",
    shortLabel: "IOP & Murphy",
    subtitle: "Family, Outdoors & Boykin Spaniel · Isle of Palms",
    category: "Lifestyle",
    accentColor: "#EB5E47",
    tintBg: "#FFF3EE",
    position: TOWN_GRID.blockCenters["iop-family-cottage"],
    cameraOffset: [14, 11, 15],
    lookAtOffset: [0, 1.3, 0],
    timeframe: "Life Outside Code",
    roleTitle: "Husband, Girl Dad & Dog Owner",
    organization: "Isle of Palms (IOP), SC",
    summary:
      "A Lowcountry pastel beach cottage and sandy Atlantic shoreline on Isle of Palms—celebrating time outdoors with my wife, our 2-year-old daughter, and Murphy the Boykin Spaniel.",
    images: [
      {
        src: "/images/iop/murphy-in-pool.jpg",
        alt: "Murphy the Boykin Spaniel cooling off in a blue pool",
        caption: "Murphy cooling off",
      },
      {
        src: "/images/iop/murphy-beach-combers.jpg",
        alt: "A family and their dog enjoying a cloudy day on an Isle of Palms beach",
        caption: "Beachcombing on Isle of Palms",
      },
      {
        src: "/images/iop/murphy-on-the-rug.jpg",
        alt: "Murphy the Boykin Spaniel relaxing on a patterned rug at home",
        caption: "A quiet moment at home",
      },
    ],
    metrics: [
      { label: "Family", value: "Wife & Daughter" },
      { label: "Toddler", value: "2 Years Old" },
      { label: "Best Boy", value: "Murphy (Boykin)" },
      { label: "Favorite Spot", value: "Outdoors / IOP" },
    ],
    sections: [
      {
        heading: "Family & Coastal Mornings",
        body: "My favorite hours are spent away from the keyboard with my wife and our 2-year-old daughter—building sandcastles on IOP, chasing waves, and enjoying Lowcountry evenings together.",
      },
      {
        heading: "Outdoors & Murphy the Boykin Spaniel",
        body: "Always out in the South Carolina sunshine—whether walking coastal trails, paddling marsh creeks, or playing fetch with Murphy, our energetic Boykin Spaniel.",
      },
    ],
    tags: [
      "Family Time",
      "2-Year-Old Daughter",
      "Boykin Spaniel (Murphy)",
      "Outdoors",
      "Isle of Palms",
    ],
  },
  {
    id: "marion-square-soccer",
    order: 12,
    name: "Charleston Pickup Soccer & Futsal",
    shortLabel: "Pickup Soccer & Futsal",
    subtitle: "Pickup Soccer & Futsal · Charleston",
    category: "Lifestyle",
    accentColor: "#DB0007",
    tintBg: "#FFF1F1",
    position: TOWN_GRID.blockCenters["marion-square-soccer"],
    cameraOffset: [8.6, 7.5, 9.7],
    lookAtOffset: [0, 0.35, 0],
    timeframe: "Life Outside Code",
    roleTitle: "Soccer Player & Fan",
    organization: "Marion Square Park · Charleston, SC",
    summary:
      "A love of pickup soccer and futsal, both on the pitch and from the stands—enjoying the competition, teamwork, and matchday atmosphere.",
    metrics: [
      { label: "Sport", value: "Soccer & Futsal" },
      { label: "Playing", value: "Pickup" },
      { label: "Watching", value: "Matchday" },
      { label: "Team Colors", value: "Arsenal Red & White" },
    ],
    sections: [
      {
        heading: "Pickup Soccer & Futsal",
        body: "Playing pickup soccer and futsal is a favorite way to compete, stay active, and enjoy the teamwork and quick decisions that make every match rewarding.",
      },
      {
        heading: "Watching the Game",
        body: "Following soccer brings the excitement of matchday—the tactics, momentum swings, and shared energy of the crowd.",
      },
    ],
    tags: [
      "Pickup Soccer",
      "Futsal",
      "Playing & Watching",
      "Arsenal Colors",
      "Teamwork",
    ],
  },
];

export const LANDMARK_ORDER: LandmarkId[] = LANDMARKS.map((l) => l.id);

export const LANDMARK_BY_ID: Record<LandmarkId, LandmarkConfig> =
  LANDMARKS.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<LandmarkId, LandmarkConfig>
  );

export const RESUME_DATA: ResumeData = {
  profileSummary:
    "Results-driven Full Stack Software Engineer with 6+ years of software development experience spanning federal healthcare, defense and enterprise digital commerce. Combines application modernization, software architecture, technical leadership and AI-assisted engineering to deliver accessible, maintainable software and measurable operational value. Career accomplishments include an 83%+ reduction in test case preparation time, modernization of over 75% of a federal application, a 30% reduction in production defects and NIWC recognition for technology innovation.",
  experiences: [
    {
      id: "bah",
      role: "Software Engineer II",
      company: "Booz Allen Hamilton",
      period: "Aug 2022 – Present",
      landmarkId: "booz-allen-tower",
      landmarkLabel: "Booz Allen Tower",
      bullets: [
        {
          title: "Enterprise Modernization",
          detail:
            "Pioneered adoption of the VA's BIP Component Library, implementing 40+ Section 508-compliant components across over 75% of a federal application and replacing unsupported legacy technology.",
        },
        {
          title: "Software Architecture",
          detail:
            "Engineered reusable React and TypeScript data table components supporting server-side pagination, filtering, sorting, dynamic columns and large datasets. Developed Java Spring Boot APIs across controller, service and repository layers.",
        },
        {
          title: "AI Engineering & Innovation",
          detail:
            "Led early adoption of enterprise Spec-Driven Development (SDD), partnering with tool developers to identify capability gaps and incorporate actionable improvements into contract-wide tooling.",
        },
        {
          title: "Workflow Automation",
          detail:
            "Reduced Jira test case preparation time by over 83%, from 30–60 minutes to under five minutes, through reusable AI automation demonstrated to approximately 50 Civil Tech professionals and adopted beyond the immediate project.",
        },
        {
          title: "Quality Engineering",
          detail:
            "Reduced production defects by 30% through test-driven development and defect triage. Established reusable AI-assisted testing workflows to strengthen acceptance criteria coverage and reduce review rework.",
        },
        {
          title: "Technical Leadership",
          detail:
            "Mentor developers within a 12-engineer team, influence architectural decisions and champion engineering standards through code reviews, technical demonstrations, published articles and repository-specific GitHub Copilot instructions.",
        },
      ],
    },
    {
      id: "tiag-lead",
      role: "Technical Lead",
      company: "The Informatics Applications Group (TIAG)",
      period: "Sep 2021 – Aug 2022",
      landmarkId: "tiag-command-campus",
      landmarkLabel: "DVEIVR Campus",
      bullets: [
        {
          title: "Mission-Critical Recovery",
          detail:
            "Led restoration of the Defense Veterans Eye Injury and Vision Registry (DVEIVR), rebuilding critical research capabilities supporting congressional budget decisions following an unsuccessful contractor delivery.",
        },
        {
          title: "Project & Technical Leadership",
          detail:
            "Directed development priorities, architecture, sprint planning, junior developer mentorship and government stakeholder engagement, restoring customer confidence and contributing to additional contract work.",
        },
        {
          title: "Business Transformation",
          detail:
            "Restored stakeholder platform functionality and strengthened government customer relationships following previous contractor delivery failures.",
        },
      ],
    },
    {
      id: "tiag-jr",
      role: "Junior Developer",
      company: "The Informatics Applications Group (TIAG)",
      period: "Apr 2020 – Sep 2021",
      landmarkId: "niwc-innovation-pavilion",
      landmarkLabel: "NIWC Pavilion",
      bullets: [
        {
          title: "Software Innovation",
          detail:
            "Contributed to a reusable Vue.js SDK accelerating DoD documentation website development, earning team recognition from the Naval Information Warfare Center (NIWC) for disruptive technology innovation.",
        },
        {
          title: "Full Stack Development",
          detail:
            "Developed and maintained reusable application features using React, Java and C# in support of DoD software initiatives.",
        },
      ],
    },
    {
      id: "shimano",
      role: "Digital Business Coordinator",
      company: "Shimano North America Fishing",
      period: "Jan 2017 – Apr 2020",
      landmarkId: "shimano-harbor-pier",
      landmarkLabel: "Shimano Pier",
      bullets: [
        {
          title: "Digital Product Management",
          detail:
            "Managed seven North American websites across Shimano, G.Loomis and PowerPro, coordinating modernization, design, product launches and international development partnerships.",
        },
        {
          title: "Customer & Dealer Experience",
          detail:
            "Conducted field research and platform onboarding across 18+ retail locations, informing B2B modernization that streamlined dealer ordering, warranty claims, inventory visibility and digital asset distribution.",
        },
      ],
    },
  ],
  competencies: [
    {
      category: "Frontend",
      skills: [
        "React",
        "TypeScript",
        "JavaScript",
        "Vue.js",
        "MUI",
        "USWDS",
        "Section 508",
        "WCAG",
      ],
    },
    {
      category: "Backend",
      skills: [
        "Java",
        "Spring Boot",
        "Node.js",
        "SQL",
        "C#",
        "REST APIs",
        "GraphQL",
      ],
    },
    {
      category: "AI Engineering",
      skills: [
        "GitHub Copilot",
        "Spec-Driven Development",
        "Context Engineering",
        "Prompt Engineering",
        "Reusable AI Skills",
      ],
    },
    {
      category: "Quality & Delivery",
      skills: [
        "Jest",
        "React Testing Library",
        "TDD",
        "Git",
        "Harness",
        "Jenkins",
        "Agile",
      ],
    },
    {
      category: "Independent Development",
      skills: ["Python", "LangChain", "LangGraph", "LLM Integration", "RAG"],
    },
  ],
  education: {
    degree: "Bachelor of Arts — Sociology",
    note: "Human-centered systems perspective informing accessibility, field research, and technical leadership.",
    landmarkId: "sociology-amphitheater",
  },
};
