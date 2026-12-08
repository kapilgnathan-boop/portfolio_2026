// Microsoft Family — mobile re-architecture and web system (projects 01 + 02).
// Local draft case study.
// Images: mobile visuals go in ./images/, web visuals in
// ../02-family-web-responsive-system/images/. Set an asset's `src` to the
// file path to replace its placeholder.
// Wording is cleaned for a public reader: no colleague names, internal
// code names, links, telemetry or roadmap dates. No result is claimed
// that was not measured.
window.portfolioCaseStudies = window.portfolioCaseStudies || {};
window.portfolioCaseStudies["microsoft-family"] = {
  slug: "microsoft-family",
  projectTitle: "Microsoft Family",
  displayTitle: "ONE FAMILY, EVERY SCREEN",
  category: "Product Systems",
  year: "2026",
  tagline: "Microsoft Family — Designing a family home base across devices",
  summary:
    "Turning a fragmented safety utility into a clear family dashboard — a mobile-first architecture parents can act on, and a web system that stays coherent without copying mobile screens.",
  status: "draft",
  publishReady: false,
  layout: "flagship",
  hero: {
    src: null,
    assetId: "hero — family dashboard across mobile and web",
    alt: "Microsoft Family dashboard on mobile and web.",
    referenceOnly: true,
    width: 1800,
    height: 1000,
  },
  metadata: [
    { label: "Organisation", value: "Microsoft" },
    { label: "Product", value: "Microsoft Family" },
    { label: "Year", value: "2026" },
    { label: "Role", value: "Senior Designer" },
    { label: "Surfaces", value: "Mobile · Web · Windows" },
    { label: "Status", value: "Proposed & prototyped" },
    {
      label: "Services",
      value: "Information architecture, design framework, responsive system, prototyping, visual direction, stakeholder alignment",
    },
  ],
  transformation: {
    title: "The shift at a glance",
    caption: "From a collection of safety settings to a family home base",
    columns: ["Before", "Direction"],
    rows: [
      ["Important information hidden away", "A home screen built around what parents need to know now"],
      ["Settings scattered across surfaces", "One architecture for reporting, screen time, apps, web safety and approvals"],
      ["A safety utility", "A broader family experience: awareness, control and healthy habits"],
      ["Web as a stretched copy of mobile", "Web designed for the browser, with the same mental model"],
      ["Decisions blocked by an evolving vision", "A phased plan that gives engineering decisions now"],
    ],
  },
  evidenceMatrix: {
    title: "Problems to design decisions",
    caption: "What we found, how the design responds and the value it aims for",
    columns: ["What we found", "Design response", "Intended value"],
    rows: [
      ["Parents couldn’t find key information on the home screen", "A dashboard organised by family member, status and next action", "Parents see what matters at a glance"],
      ["Controls were spread across apps and surfaces", "One scalable architecture shared by mobile, web and Windows", "Fewer places to look, one mental model"],
      ["Setup and device connection felt heavy", "Simplified onboarding and device-connection flows", "Families get started faster"],
      ["Copying mobile layouts to the web ignored the browser", "Shared structure, surface-specific components and density", "Each surface feels native"],
    ],
  },
  principles: [
    {
      title: "Start from parent intent",
      description: "Design around what a parent wants to know or do, not around where a setting happens to live.",
    },
    {
      title: "Person, situation, action",
      description: "Every view leads with who it is about, what is happening and what to do next.",
    },
    {
      title: "Feature parity, not layout parity",
      description: "Keep the same capabilities and mental model everywhere, while letting each surface behave natively.",
    },
    {
      title: "Phase the vision",
      description: "Separate near-term needs from long-term ambitions so teams can build with confidence.",
    },
  ],
  features: [
    {
      title: "A dashboard built on three pillars",
      paragraphs: [
        "I framed the home screen around three things parents need: understanding what is happening, taking control, and building safer habits.",
        "Each family member gets a clear summary of status and the next useful action, with cards that can grow as new features arrive.",
      ],
      assets: [
        { id: "dashboard", title: "Family dashboard", description: "Mobile home screen organised around the three pillars." },
      ],
    },
    {
      title: "Getting families set up",
      paragraphs: [
        "Onboarding and device connection were simplified so a parent can add family members and devices without hunting through settings.",
      ],
      walkthroughTitle: "Setup flow",
      walkthrough: [
        "Create or join a family",
        "Add family members",
        "Connect their devices",
        "See the first activity summary",
      ],
      assets: [
        { id: "onboarding", title: "Onboarding and device connection", description: "Key steps of the setup journey." },
      ],
    },
    {
      title: "An architecture that scales",
      paragraphs: [
        "Reporting, screen time, apps, web safety, approvals and family management sit in one structure that works across mobile, web and Windows — with room for new features.",
      ],
      assets: [
        { id: "ia-map", title: "Information architecture", description: "How family features are organised across surfaces." },
      ],
    },
    {
      title: "A web system made for the browser",
      paragraphs: [
        "The web portal keeps the same structure as mobile but uses the extra space well: clear left navigation, a dedicated activity area, responsive card and tile rules, and full keyboard and pointer support.",
        "I documented card anatomy, view-by-view specifications and accessibility guidance so engineering had clear rules to build from.",
      ],
      assets: [
        { id: "web-system", title: "Responsive web system", description: "Card and tile anatomy across breakpoints." },
      ],
    },
  ],
  serviceArchitecture: {
    title: "How the experience fits together",
    description: "One structure shared across surfaces, delivered in phases.",
    lanes: [
      { title: "Awareness", steps: ["Family dashboard", "Activity reports", "Notifications"] },
      { title: "Control", steps: ["Screen time", "Apps and games", "Web safety", "Approvals"] },
      { title: "Foundation", steps: ["Onboarding", "Family management", "Design framework and components"] },
    ],
    caption: "A simplified view of the family experience, recreated for this case study.",
  },
  tradeoffs: {
    title: "Questions worked through with product and engineering",
    caption: "Open questions and how the design handled them",
    columns: ["Open question", "Design consideration"],
    rows: [
      ["How do we move fast while the vision evolves?", "A phased plan: framework and key screens first, wider migration next"],
      ["What if the data a design needs isn’t available yet?", "Document unsupported data early so visuals never promise missing capabilities"],
      ["Should web mirror mobile exactly?", "Share structure and features, adapt layout and interaction to the browser"],
      ["What about missing components?", "Define new patterns and feed them back into the component library"],
    ],
  },
  chartData: {
    metrics: [
      {
        label: "A plan leadership could act on",
        statusLabel: "QUALITATIVE · STAKEHOLDER FEEDBACK",
        detail: "Leadership welcomed the phased plan and used it to assess coverage of existing mobile features.",
      },
      {
        label: "Prototype as alignment tool",
        statusLabel: "QUALITATIVE · STAKEHOLDER FEEDBACK",
        detail: "The web prototype became the shared reference for product and engineering reviews.",
      },
      {
        label: "Engineering validation",
        statusLabel: "QUALITATIVE · IN PROGRESS",
        detail: "Engineering built an early version of the web structure for hands-on design validation.",
      },
      {
        label: "Release and usage",
        statusLabel: "NOT YET MEASURED",
        detail: "Adoption, task success and satisfaction will be added once data can be shared.",
      },
    ],
  },
  outcomesTitle: "Impact so far",
  deepDives: [
    {
      id: "explorations",
      title: "Explorations and directions considered",
      description:
        "Alternative visual directions and illustration styles, dashboard card hierarchies, switching between children, customizable cards and different onboarding concepts were explored and reviewed.",
      assets: [
        { id: "explorations", title: "Explorations", description: "Visual directions and dashboard alternatives." },
      ],
    },
    {
      id: "research-signals",
      title: "Research signals used",
      description:
        "The work built on earlier Family research, jobs-to-be-done, current-state flows and reviews of leading family-safety products. Formal usability testing of the new design is a next step.",
    },
  ],
  sections: [
    {
      id: "opportunity",
      number: "01",
      title: "The opportunity",
      paragraphs: [
        "Microsoft Family had grown across mobile, web and Windows. Over time, important information became hard to find and safety controls ended up scattered across surfaces.",
        "The initiative set out to grow from a safety utility into a broader family experience — with mobile as the parent’s main surface, and web and Windows staying coherent with it.",
        "As Senior Designer, I shaped the system: information architecture, design framework, migration approach, components and visual direction, working closely with product and engineering leaders.",
        "How might we give parents one clear home base for their family, on every screen they use?",
      ],
      assets: [
        { id: "context-map", title: "Where Family lives", description: "Mobile, web and Windows surfaces." },
      ],
      transformation: true,
    },
    {
      id: "problem",
      number: "02",
      title: "What stood in the way",
      paragraphs: ["Reviews of the current experience and earlier research pointed to four problems."],
      findingsTitle: "Four problems to solve",
      findings: [
        ["Hidden information", "The home screen didn’t surface what parents needed or what to do next."],
        ["Scattered controls", "Settings and safety tools lived in different places on different surfaces."],
        ["Open questions", "Naming, who each feature serves and how onboarding should work were still unresolved."],
        ["Moving targets", "Engineering needed decisions and migration-ready patterns while the vision was still evolving."],
      ],
      assets: [
        { id: "current-state", title: "Current state", description: "Before and after comparison." },
      ],
      deepDiveIds: ["research-signals"],
    },
    {
      id: "strategy",
      number: "03",
      title: "From problems to principles",
      paragraphs: [
        "The strategy was mobile-first, with one structure shared by web and Windows — delivered in phases so the team could build now without locking in the long-term vision.",
      ],
      evidenceMatrix: true,
      principles: true,
      deepDiveIds: ["explorations"],
    },
    {
      id: "solution",
      number: "04",
      title: "Designing the experience",
      paragraphs: ["Four connected pieces bring the strategy to life across mobile and web."],
      features: true,
      architecture: true,
    },
    {
      id: "execution",
      number: "05",
      title: "Working across teams",
      paragraphs: [
        "I wrote a phased design plan covering foundation, onboarding, reporting and safety controls, and ran regular workshops and design reviews with product and engineering.",
        "Prototypes and review narratives kept everyone aligned, while open questions about research, naming and data were raised early instead of hidden in visuals.",
      ],
      assets: [
        { id: "prototype", title: "Clickable prototype", description: "Prototype used in design reviews." },
      ],
      tradeoffs: true,
    },
    {
      id: "outcome",
      number: "06",
      title: "Outcome and reflection",
      paragraphs: [
        "The work gave the team a shared architecture, a phased plan and a web system ready to build on. Release and usage results are not yet confirmed, so the impact below stays qualitative.",
        "What I learned: define the product clearly before committing visual hierarchy. Treat evidence quality as part of design quality. Feature parity is not layout parity. And a phased architecture lets engineering move forward without pretending the long-term vision is settled.",
      ],
      outcomes: true,
    },
  ],
};
