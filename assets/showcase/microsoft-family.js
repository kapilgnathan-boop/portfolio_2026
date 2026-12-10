// Microsoft Family: quick project preview (draft).
// Source: assets/case-studies/01-family-mobile-rearchitecture/case-study-data.js,
// rewritten for recruiters. No colleague names, internal code names, links,
// telemetry or roadmap dates. Impact stays qualitative; nothing here is a
// measured result.
//
// Gallery: the preview film, then the four numbered boards from
// assets/Project Images/Family (converted to JPEG).
// The film plays muted, with no sound button (the user's choice).
// BEFORE PUBLISHING: gallery-05 mentions "Bridge".
window.portfolioShowcase = window.portfolioShowcase || {};
window.portfolioShowcase["microsoft-family"] = {
  slug: "microsoft-family",
  status: "draft",
  pageTitle: "Microsoft Family",
  title: "One family, every screen",
  year: "2026",
  area: { label: "MICROSOFT FAMILY / ", value: "Mobile, web & Windows" },
  category: "Product Systems",
  intro:
    "Turning a scattered set of safety settings into one clear family home base: a mobile-first structure parents can act on, and a web system that stays consistent without copying mobile screens.",
  gallery: [
    {
      type: "video",
      src: "assets/showcase/microsoft-family/gallery-01.webm",
      poster: "assets/showcase/microsoft-family/gallery-01-poster.jpg",
      fit: "contain",
      background: "#ffffff",
      label: "Preview film: the Family experience",
      alt: "Preview film: family illustrations and the redesigned Family app, with a child's screen time, spending and an extra-time request.",
    },
    {
      type: "image",
      src: "assets/showcase/microsoft-family/gallery-02.jpg?v=2",
      fit: "contain",
      background: "#fcfbf9",
      label: "Setting the visual language",
      alt: "Four visual language directions for Microsoft Family: Flow, Meadow, Whimsy and Collage.",
    },
    {
      type: "image",
      src: "assets/showcase/microsoft-family/gallery-03.jpg",
      fit: "contain",
      background: "#fcfbf9",
      label: "One family home across mobile and web",
      alt: "Family app onboarding on two phones next to the Family web home, with screen time, content filters and spending.",
    },
    {
      type: "image",
      src: "assets/showcase/microsoft-family/gallery-04.jpg",
      fit: "contain",
      background: "#fcfbf9",
      label: "App workflows: dashboard, onboarding and approvals",
      alt: "Rows of mobile screens mapping the dashboard, onboarding and approval flows.",
    },
    {
      type: "image",
      src: "assets/showcase/microsoft-family/gallery-05.jpg",
      fit: "contain",
      background: "#fcfbf9",
      label: "From design to prototype to code handoff",
      alt: "Six prototype screens: screen time, content filter, spending, daily schedule, a game's limits and My family.",
    },
  ],
  // Overview band: a sentence-start label, a short headline that finishes it,
  // and one line of detail. "SO THAT" states the intent, not a measured result.
  facts: [
    { label: "I LED", title: "Structure and visual direction", text: "Senior Designer. Information architecture, framework and visuals." },
    { label: "SO THAT", title: "Parents see what matters first", text: "One structure on every screen, phased so teams could start building now." },
  ],
  // Quick look: a one-minute summary that points to the full case study.
  // The problem, three key decisions (moves) and the outcome; the rest
  // (approach, execution, reflection) lives in the case study.
  quickLook: {
    readTime: "1 MIN READ",
    caseStudyReadTime: "5 MIN READ",
    problem:
      "Microsoft Family had grown across mobile, web and Windows. The home screen didn’t show parents what mattered, safety controls were spread across surfaces and setup felt heavy, while engineering needed decisions before the vision was settled.",
    // Project glance card: role, platform, partners and reflection, taken from
    // the case study. Why it mattered = problem; approach = the decisions;
    // outcome = the stills deck plus the landed points.
    card: {
      summary: "One clear family home base across mobile, web and Windows.",
      tags: ["Senior Designer", "Information architecture", "Visual direction"],
      meta: [{ label: "Platform", value: "Mobile, web & Windows" }, { label: "Year", value: "2026" }],
      partnersLabel: "Partners collaborated",
      partners: ["Product leads", "Engineering leads"],
      reflection: [
        "Define the product clearly before committing visual hierarchy.",
        "Feature parity is not layout parity.",
        "A phased architecture lets engineering move forward without pretending the long-term vision is settled.",
      ],
    },
    decisionsTitle: "Three key decisions",
    landed: [
      "Proposed and prototyped; engineering built an early version of the web structure to validate it.",
      "The phased plan and web prototype became shared references for product and engineering (qualitative).",
      "Release status and usage results not yet confirmed.",
    ],
  },
  moves: [
    {
      context: "Parents couldn’t find what mattered",
      title: "A home screen built around each family member",
      text: "Every card leads with who it is about, what is happening and what to do next.",
    },
    {
      context: "Controls lived in different places",
      title: "One structure on every screen",
      text: "Reporting, screen time, apps, web safety and approvals share one structure across mobile, web and Windows.",
    },
    {
      context: "Engineering needed decisions while the vision evolved",
      title: "A phased plan teams could build on now",
      text: "The framework and key screens come first, with the wider move to follow, without locking in the long-term vision.",
    },
  ],
  fullCaseStudy: {
    href: "project.html?preview=microsoft-family",
    label: "READ THE FULL CASE STUDY",
  },
};
