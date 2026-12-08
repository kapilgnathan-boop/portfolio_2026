// AI-assisted design tooling and prototyping workflows (project 12).
// Local draft case study — a reflective "lab" piece.
// Images: drop files into ./images/ and set an asset's `src` to
// "assets/case-studies/12-ai-design-tooling/images/<file>".
// Wording is cleaned for a public reader: no colleague names, internal
// tool or repository names, code or links. No adoption or time saving is
// claimed, because none was measured.
window.portfolioCaseStudies = window.portfolioCaseStudies || {};
window.portfolioCaseStudies["ai-design-tooling"] = {
  slug: "ai-design-tooling",
  projectTitle: "AI-Assisted Design Tooling",
  displayTitle: "FEWER TOOLS, BETTER PROBLEMS",
  category: "Design Technology · Lab",
  year: "2025 — 2026",
  tagline: "Lab — From AI experiments to adoptable design workflows",
  summary:
    "Building AI-assisted tools to speed up asset creation and prototyping — and the more important lesson that followed: impact comes from adoption, not from the number of tools you build.",
  status: "draft",
  publishReady: false,
  layout: "flagship",
  hero: {
    src: null,
    assetId: "hero — AI-assisted asset builder in use",
    alt: "AI-assisted design tool generating assets.",
    referenceOnly: true,
    width: 1800,
    height: 1000,
  },
  metadata: [
    { label: "Organisation", value: "Microsoft" },
    { label: "Type", value: "Self-initiated experiments" },
    { label: "Year", value: "2025 — 2026" },
    { label: "Role", value: "Builder & design technologist" },
    { label: "Tools", value: "Claude · VS Code · generative tools" },
    { label: "Status", value: "Exploratory" },
    {
      label: "Services",
      value: "Workflow prototyping, asset automation, design-to-code experiments, reflection and reframing",
    },
  ],
  atAGlance: {
    title: "At a glance",
    items: [
      {
        label: "The challenge",
        text: "AI tools can shorten design cycles, but scattered experiments can create duplication and low adoption.",
      },
      {
        label: "My contribution",
        points: [
          "Built an AI-assisted asset builder and code-based prototyping workflows",
          "Used Claude, VS Code and generative tools",
          "Reflected on adoption and duplication across teams",
          "Shifted to validated, shared use cases",
        ],
      },
      {
        label: "The approach",
        points: [
          "Validate the shared problem before building",
          "Optimise for integration and adoption, not tool count",
          "Use secure, approved workflows",
        ],
      },
      { label: "The direction", text: "Targeted workflow prototypes rather than a single platform." },
      { label: "Status", text: "Exploratory; adoption was limited." },
      { label: "Outcome", text: "Faster experimentation, self-assessed. Time saved and usage were not measured." },
      { label: "Reflection", text: "Impact is adoption, not volume." },
    ],
  },
  transformation: {
    title: "The shift at a glance",
    caption: "How my approach to AI tooling changed",
    columns: ["Where I started", "Where I landed"],
    rows: [
      ["Build a tool for each pain point", "Validate a shared problem before building anything"],
      ["Measure progress by tools shipped", "Measure progress by people actually using them"],
      ["Build alone, share later", "Align with teams early"],
      ["Use whatever is fastest", "Use secure, approved workflows"],
    ],
  },
  evidenceMatrix: {
    title: "What the experiments taught me",
    caption: "What happened, what I changed and why it matters",
    columns: ["What happened", "What I changed", "Why it matters"],
    rows: [
      ["Experiments moved fast", "Kept AI in the workflow for exploration and prototyping", "Faster iteration on ideas"],
      ["Similar tools were built by different people", "Look for existing efforts and shared problems first", "Less duplication across teams"],
      ["Tools saw limited adoption", "Prioritise integration into how teams already work", "Tools that people actually use"],
      ["Security and third-party limits applied", "Work within approved tools and workflows", "Experiments that can scale safely"],
    ],
  },
  principles: [
    {
      title: "Problem before tool",
      description: "Validate that a problem is shared before building something to solve it.",
    },
    {
      title: "Adoption is the outcome",
      description: "A tool only matters when it fits how people already work.",
    },
    {
      title: "Build with, not for",
      description: "Align with the teams who will use a tool early, not after it is finished.",
    },
    {
      title: "Safe by default",
      description: "Experiment within secure, approved workflows so good ideas can scale.",
    },
  ],
  features: [
    {
      title: "An AI-assisted asset builder",
      paragraphs: [
        "I built a tool that uses AI to generate design assets, turning a slow, manual task into a fast, repeatable one.",
      ],
      assets: [
        { id: "asset-builder", title: "Asset builder", description: "The builder generating a set of assets." },
      ],
    },
    {
      title: "Prototyping with code",
      paragraphs: [
        "Using Claude and VS Code, I explored design-to-code workflows that let me test interaction ideas as working prototypes instead of static screens.",
      ],
      assets: [
        { id: "code-prototypes", title: "Code prototypes", description: "Working prototypes built with AI assistance." },
      ],
    },
    {
      title: "Workflow experiments",
      paragraphs: [
        "Smaller experiments looked at where generative tools could speed up everyday design work.",
      ],
      walkthroughTitle: "Areas explored",
      walkthrough: [
        "Asset generation and automation",
        "Design-to-code",
        "Faster prototype iteration",
      ],
      assets: [
        { id: "workflows", title: "Workflow experiments", description: "Examples of AI in everyday design tasks." },
      ],
    },
  ],
  chartData: {
    metrics: [
      {
        label: "Faster experimentation",
        statusLabel: "QUALITATIVE · SELF-ASSESSED",
        detail: "AI-assisted workflows sped up how quickly I could explore and prototype ideas.",
      },
      {
        label: "Limited adoption",
        statusLabel: "QUALITATIVE · HONEST REFLECTION",
        detail: "Overlapping tools saw limited uptake and didn’t scale on their own.",
      },
      {
        label: "Time saved and usage",
        statusLabel: "NOT MEASURED",
        detail: "No time-saved or active-user data exists for these experiments.",
      },
    ],
  },
  outcomesTitle: "What it added up to",
  deepDives: [
    {
      id: "explorations",
      title: "Explorations along the way",
      description: "Early versions and alternative directions tried before the experiments settled.",
      assets: [
        { id: "explorations", title: "Explorations", description: "Early versions and alternative directions." },
      ],
    },
    {
      id: "signals",
      title: "How I evaluated the work",
      description:
        "This reflection draws on my own assessment and feedback from teammates and learning groups. There was no formal adoption study.",
    },
  ],
  sections: [
    {
      id: "opportunity",
      number: "01",
      title: "The opportunity",
      paragraphs: [
        "AI tools promise to shorten design cycles. Asset creation was slow and manual, and prototypes took too long to iterate.",
        "So I started building: an AI-assisted asset builder, code-based prototyping workflows with Claude and VS Code, and smaller experiments with generative tools.",
        "This is a lab piece. It is as much about what I learned as what I built.",
        "How might AI make design work faster — in a way that a whole team actually benefits from?",
      ],
      assets: [
        { id: "before-after", title: "Before and after", description: "A manual design task compared with the AI-assisted version." },
      ],
      transformation: true,
    },
    {
      id: "experiments",
      number: "02",
      title: "What I built",
      paragraphs: ["Three strands of experimentation, each aimed at a real bottleneck in design work."],
      features: true,
    },
    {
      id: "setback",
      number: "03",
      title: "What didn’t work",
      paragraphs: [
        "The experiments moved quickly, but speed for one person didn’t become impact for the team.",
      ],
      findingsTitle: "Three honest findings",
      findings: [
        ["Overlap", "Several independently built tools solved similar problems in parallel."],
        ["Limited adoption", "Tools that worked for me didn’t automatically fit how others worked."],
        ["Real constraints", "Security and third-party tool limits shaped what could be used at scale."],
      ],
      deepDiveIds: ["explorations", "signals"],
    },
    {
      id: "reframe",
      number: "04",
      title: "Reframing the practice",
      paragraphs: [
        "I shifted from building for volume to validating shared problems, aligning with teams early and prioritising integration over new tools.",
      ],
      evidenceMatrix: true,
      principles: true,
      assets: [
        { id: "decision-framework", title: "Decision framework", description: "How I now decide whether a tool is worth building." },
      ],
    },
    {
      id: "reflection",
      number: "05",
      title: "Outcome and reflection",
      paragraphs: [
        "The lasting result isn’t a single tool — it’s a better way of deciding what to build. No time-saved or adoption data was collected, so the outcome below stays qualitative.",
        "What I learned: impact is adoption, not volume. And experimentation needs governance, security and clear ownership to grow beyond one person’s desk.",
      ],
      outcomes: true,
    },
  ],
};
