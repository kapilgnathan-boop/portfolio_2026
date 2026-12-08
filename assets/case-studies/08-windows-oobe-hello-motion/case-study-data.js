// OOBE completion and Windows Hello motion (project 08).
// Local draft case study.
// Images: drop files into ./images/ and set an asset's `src` to
// "assets/case-studies/08-windows-oobe-hello-motion/images/<file>".
// For motion, export a still frame (PNG/JPG) for each slot; video can be
// added later with captions and a poster image.
// Wording is cleaned for a public reader: no colleague names, internal
// code names or links. No result is claimed that was not measured.
window.portfolioCaseStudies = window.portfolioCaseStudies || {};
window.portfolioCaseStudies["windows-motion"] = {
  slug: "windows-motion",
  projectTitle: "Windows Setup & Hello Motion",
  displayTitle: "MOTION WITH MEANING",
  category: "Motion Design",
  year: "2025",
  tagline: "Windows — Using motion to confirm completion without implying the wrong technology",
  summary:
    "Refining the moment Windows setup completes, so the celebration says the right thing — then aligning Windows Hello success and error motion with the Windows motion system.",
  status: "draft",
  publishReady: false,
  layout: "flagship",
  hero: {
    src: null,
    assetId: "hero — still from the completion animation",
    alt: "Still frame from the Windows setup completion animation.",
    referenceOnly: true,
    width: 1800,
    height: 1000,
  },
  metadata: [
    { label: "Organisation", value: "Microsoft" },
    { label: "Product", value: "Windows setup · Windows Hello" },
    { label: "Year", value: "2025" },
    { label: "Duration", value: "3 months" },
    { label: "Role", value: "Motion designer / Senior UX designer" },
    { label: "Status", value: "Assets delivered" },
    {
      label: "Services",
      value: "Motion design, concept refinement, asset production, motion-system alignment",
    },
  ],
  transformation: {
    title: "The shift at a glance",
    caption: "What changed in the completion moment",
    columns: ["Before", "After"],
    rows: [
      ["Sparkles that read as “AI”", "Confetti that simply says “you’re done”"],
      ["One-off motion choices", "Motion aligned with Windows motion principles"],
      ["Format decided late", "GIF, video and JSON delivered with usage guidance"],
    ],
  },
  evidenceMatrix: {
    title: "Problems to design decisions",
    caption: "What we found, how the design responds and the value it aims for",
    columns: ["What we found", "Design response", "Intended value"],
    rows: [
      ["Sparkles implied an AI feature that wasn’t there", "Replace sparkles with confetti", "Celebration without a misleading promise"],
      ["Success and error states lacked a shared language", "Explore Hello states with the design-system team", "Consistent, trustworthy feedback"],
      ["Formats and runtime limits were unclear", "Agree dimensions, formats and feasibility early", "Assets that can actually ship"],
    ],
  },
  principles: [
    {
      title: "Motion is meaning",
      description: "Every animation communicates state. Choose metaphors for what they say, not only how they look.",
    },
    {
      title: "Reuse what works",
      description: "Build on validated sequences instead of starting from scratch.",
    },
    {
      title: "Design for the runtime",
      description: "Formats, dimensions and performance are design decisions, made early.",
    },
  ],
  features: [
    {
      title: "A completion moment that tells the truth",
      paragraphs: [
        "The original completion animation used sparkles — a visual shorthand now widely associated with AI. Because setup completion isn’t an AI feature, the motion risked implying something that wasn’t there.",
        "I reworked the existing composition, removed the sparkles and introduced confetti: still celebratory, but honest about what just happened.",
      ],
      assets: [
        { id: "sparkle-vs-confetti", title: "Sparkles vs confetti", description: "Side-by-side frames of the two treatments." },
        { id: "completion-final", title: "Final completion motion", description: "Still frames from the final animation." },
      ],
    },
    {
      title: "Windows Hello success and error states",
      paragraphs: [
        "Signing in with Windows Hello needs clear, reassuring feedback. I explored success and error states and brought the work to the design-system team to align illustration style, motion guidance, sizes and formats.",
      ],
      assets: [
        { id: "hello-states", title: "Hello success and error", description: "Exploratory success and error concepts." },
      ],
    },
    {
      title: "Assets ready to build with",
      paragraphs: [
        "The motion was delivered as GIF, video and JSON, with guidance on where and how to use each — ready for prototypes and implementation discussions.",
      ],
      walkthroughTitle: "Delivery package",
      walkthrough: [
        "GIF for quick reviews and documentation",
        "Video for presentations and prototypes",
        "JSON for implementation",
        "Usage guidance for each format",
      ],
      assets: [
        { id: "delivery", title: "Delivery package", description: "Formats and usage guidance." },
      ],
    },
  ],
  tradeoffs: {
    title: "Questions worked through with the design system",
    caption: "Open questions and how the design handled them",
    columns: ["Open question", "Design consideration"],
    rows: [
      ["Does the metaphor fit the feature?", "Remove anything that implies capabilities the product doesn’t have"],
      ["Which format should ship?", "Provide GIF, video and JSON so teams can pick what the runtime supports"],
      ["Does it match the motion system?", "Review with the design-system and motion leads early"],
    ],
  },
  chartData: {
    metrics: [
      {
        label: "Assets delivered",
        statusLabel: "QUALITATIVE · CONFIRMED",
        detail: "Completion motion delivered in GIF, video and JSON with usage guidance.",
      },
      {
        label: "Design-system alignment",
        statusLabel: "QUALITATIVE · CONFIRMED",
        detail: "The design-system team linked the work to Windows motion principles and brought in the motion lead.",
      },
      {
        label: "Production use and performance",
        statusLabel: "NOT YET CONFIRMED",
        detail: "Shipping status and animation performance will be added once confirmed.",
      },
    ],
  },
  outcomesTitle: "Impact so far",
  deepDives: [
    {
      id: "explorations",
      title: "Explorations and directions considered",
      description:
        "Different completion treatments were compared side by side, alongside early Hello success and error concepts, before settling on confetti for setup.",
      assets: [
        { id: "explorations", title: "Explorations", description: "Alternative completion and Hello treatments." },
      ],
    },
    {
      id: "research-signals",
      title: "Inputs used",
      description:
        "The decisions came from design critique and a review of what each metaphor means, informed by related work on the Windows motion system and perceived performance. A formal user study is a next step.",
    },
  ],
  sections: [
    {
      id: "opportunity",
      number: "01",
      title: "The opportunity",
      paragraphs: [
        "The end of Windows setup is a small moment with a big job: it tells people everything worked and their new PC is ready.",
        "Motion in setup and sign-in communicates state, success and trust. But visual metaphors carry meaning — and the wrong one can promise something the product doesn’t do.",
        "As motion designer, I refined the completion animation and helped align Windows Hello success and error motion with the Windows motion system.",
        "How might we celebrate completion in a way that is joyful, accurate and consistent with Windows?",
      ],
      assets: [
        { id: "context", title: "Where the motion appears", description: "Setup completion and Windows Hello sign-in." },
      ],
      transformation: true,
    },
    {
      id: "problem",
      number: "02",
      title: "What stood in the way",
      paragraphs: ["A design review surfaced three issues."],
      findingsTitle: "Three issues to solve",
      findings: [
        ["The wrong metaphor", "Sparkles suggested AI, even though the feature wasn’t AI-driven."],
        ["No shared language", "Success and error states needed consistent motion across experiences."],
        ["Runtime unknowns", "Formats, sizes and performance limits needed to be agreed."],
      ],
      deepDiveIds: ["research-signals"],
    },
    {
      id: "strategy",
      number: "03",
      title: "From problems to principles",
      paragraphs: ["The approach treated motion as feedback about state, not decoration."],
      evidenceMatrix: true,
      principles: true,
      deepDiveIds: ["explorations"],
    },
    {
      id: "solution",
      number: "04",
      title: "Designing the motion",
      paragraphs: ["Three pieces of work brought the principles to life."],
      features: true,
    },
    {
      id: "execution",
      number: "05",
      title: "Working with the design system",
      paragraphs: [
        "I started the conversation with the motion and design-system team early, so illustration style, motion guidance, sizes, formats and technical feasibility were agreed before production.",
        "The assets were delivered; whether and where they shipped is not yet confirmed.",
      ],
      tradeoffs: true,
    },
    {
      id: "outcome",
      number: "06",
      title: "Outcome and reflection",
      paragraphs: [
        "The completion moment now celebrates without misleading, and the work fed into a shared motion language for success and error states. Production use isn’t confirmed, so the impact below stays qualitative.",
        "What I learned: motion metaphors carry product meaning, and format and performance decisions belong inside the design process, not after it.",
      ],
      outcomes: true,
    },
  ],
};
