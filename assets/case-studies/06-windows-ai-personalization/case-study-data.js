// Windows AI Personalization — local draft case study.
// Images: drop files into ./images/ and set each asset's `src` to
// "assets/case-studies/06-windows-ai-personalization/images/<file>".
// An asset with no `src` renders as a labelled placeholder.
// Wording is cleaned for a public reader: no colleague names, internal
// code names, links, telemetry or roadmap dates. No result is claimed
// that was not measured.
window.portfolioCaseStudies = window.portfolioCaseStudies || {};
window.portfolioCaseStudies["windows-ai-personalization"] = {
  slug: "windows-ai-personalization",
  projectTitle: "Windows AI Personalization",
  displayTitle: "PERSONAL, ON PURPOSE",
  category: "AI Product Design",
  year: "2025 — 2026",
  tagline: "Windows — Designing personalization that understands intent",
  summary:
    "Making AI-powered personalization feel discoverable, controllable and native to Windows — from choosing a wallpaper source to restyling it with generative AI, without losing trust or control.",
  status: "draft",
  publishReady: false,
  layout: "flagship",
  hero: {
    src: null,
    // Pitch film: plays muted on a loop, with mute and pause buttons.
    video: "assets/case-studies/06-windows-ai-personalization/images/hero-film.mp4?v=2",
    poster: "assets/case-studies/06-windows-ai-personalization/images/hero-film-poster.jpg?v=2",
    videoLabel: "Pitch film: AI-powered personalization in Windows",
    assetId: "hero — final composition of the personalization experience",
    alt: "Windows personalization experience with AI restyling.",
    referenceOnly: true,
    width: 1800,
    height: 1000,
  },
  metadata: [
    { label: "Organisation", value: "Microsoft" },
    { label: "Product", value: "Windows Settings" },
    { label: "Year", value: "2025 — 2026" },
    { label: "Role", value: "Senior Designer" },
    { label: "Focus", value: "AI UX · Systems · Prototyping" },
    { label: "Status", value: "Core flows complete" },
    {
      label: "Services",
      value: "Design sprints, end-to-end flows, interactive prototypes, heuristic review, cross-team alignment",
    },
  ],
  transformation: {
    title: "The shift at a glance",
    caption: "How personalization changes when AI joins the picture",
    columns: ["Before", "Direction"],
    rows: [
      ["Separate settings for each picture source", "One source model for local pictures, Spotlight, cloud photos and future sources"],
      ["No AI restyling in Settings", "Restyling offered where people already choose their wallpaper"],
      ["Generation feels like a black box", "Clear loading, progress and completion states"],
      ["Results applied without asking", "People choose between applying automatically or reviewing first"],
      ["New sources need new screens", "A pattern that scales to new providers without redesign"],
    ],
  },
  evidenceMatrix: {
    title: "Problems to design decisions",
    caption: "What we found, how the design responds and the value it aims for",
    columns: ["What we found", "Design response", "Intended value"],
    rows: [
      ["AI restyling was hard to discover", "An entry point inside the wallpaper flow itself", "People find the feature at the moment they need it"],
      ["Waiting for generation felt uncertain", "Designed loading, progress and notification states", "Confidence that something is happening"],
      ["Auto-apply could override a person’s choice", "An explicit choice between auto-apply and review-first", "People stay in control of their desktop"],
      ["Each picture source behaved differently", "A single source and provider model", "One mental model, fewer screens"],
    ],
  },
  principles: [
    {
      title: "Intent before automation",
      description: "Start from what the person is trying to express, then offer AI as a way to get there.",
    },
    {
      title: "Control stays visible",
      description: "Choices about applying, undoing and keeping results are never hidden behind generation.",
    },
    {
      title: "Every state is designed",
      description: "Loading, partial, error and completion states are first-class screens, not afterthoughts.",
    },
    {
      title: "Native to Windows",
      description: "Align early with the design system and engineering so the feature feels built in, not bolted on.",
    },
  ],
  features: [
    {
      title: "One model for every picture source",
      paragraphs: [
        "Local pictures, Windows Spotlight and cloud photos used to live in separate places with separate rules. I reframed them as providers in one source model, chosen from a single control.",
        "The same pattern leaves room for future sources — including AI — without adding new screens.",
      ],
      assets: [
        {
          id: "source-model",
          title: "Source and provider model",
          description: "How picture sources come together in one control.",
          width: 2400,
          height: 1350,
          loop: {
            interval: 3500,
            frames: [
              { src: "assets/case-studies/06-windows-ai-personalization/images/source-01.jpg", label: "PICTURE", alt: "Background settings with one source menu open: Picture, Spotlight, OneDrive Photos, Folder slideshow and Solid color." },
              { src: "assets/case-studies/06-windows-ai-personalization/images/source-02.jpg", label: "ONEDRIVE", alt: "Slideshow from OneDrive Photos: memories such as Moment of the day, Nisa's birthday and Japan trip, with photos from the chosen collection." },
              { src: "assets/case-studies/06-windows-ai-personalization/images/source-03.jpg", label: "SPOTLIGHT", alt: "A Spotlight image of the Taj Mahal on the desktop, with a flyout to pick images and choose an AI style." },
              { src: "assets/case-studies/06-windows-ai-personalization/images/source-04.jpg", label: "WEATHER AWARE", alt: "The same Spotlight image restyled with snow, with Weather aware turned on in the flyout." },
              { src: "assets/case-studies/06-windows-ai-personalization/images/source-05.jpg", label: "TIME AWARE", alt: "The same Spotlight image restyled as a moonlit night, with Time aware turned on in the flyout." },
            ],
          },
        },
      ],
    },
    {
      title: "Restyling where people already are",
      paragraphs: [
        "Instead of a separate AI destination, restyling sits inside the wallpaper flow. People can take a picture they already like and explore new looks from it.",
      ],
      walkthroughTitle: "Restyle flow",
      walkthrough: [
        "Choose a picture from any source",
        "Pick a style to explore",
        "Watch progress while the new version is generated",
        "Compare, then apply, keep or discard",
      ],
      assets: [
        {
          id: "restyle-flow",
          title: "Restyle flow",
          description: "Bringing Spotlight AI restyle controls inside Settings.",
          src: "assets/case-studies/06-windows-ai-personalization/images/restyle-flow.jpg",
          width: 2400,
          height: 1350,
        },
      ],
    },
    {
      title: "Feedback while AI works",
      paragraphs: [
        "Generative results take time. I designed the waiting moments — loading, progress, notifications when someone leaves the page, and clear errors — so the experience never goes silent.",
      ],
      assets: [
        {
          id: "generation-states",
          title: "Generation states",
          description: "Reimagining a background with a prompt, with a clear note on how long it takes.",
          src: "assets/case-studies/06-windows-ai-personalization/images/generation-states.jpg",
          width: 2400,
          height: 1350,
        },
      ],
    },
    {
      title: "Applying on the person’s terms",
      paragraphs: [
        "A new wallpaper changes the whole desktop, so applying it should be a choice. The design lets people apply results automatically or review them first, and makes it easy to go back.",
      ],
      assets: [
        {
          id: "apply-control",
          title: "Apply and review",
          description: "Restyle from Copilot, then confirm it’s applied and saved to Pictures.",
          width: 2388,
          height: 1350,
          loop: {
            interval: 4000,
            frames: [
              { src: "assets/case-studies/06-windows-ai-personalization/images/apply-01.jpg", label: "ASK", alt: "Copilot Designer with a family photo attached, a watercolour prompt and the Theme style picker open." },
              { src: "assets/case-studies/06-windows-ai-personalization/images/apply-02.jpg", label: "APPLIED", alt: "Copilot shows the watercolour result with a Windows Settings card: Background updated and saved to Pictures. The desktop wallpaper now shows the new image." },
            ],
          },
        },
      ],
    },
  ],
  serviceArchitecture: {
    title: "How the system fits together",
    description: "Three layers keep sources, generation and control separate, so each can grow on its own.",
    flow: true,
    lanes: [
      { title: "Sources", steps: ["Local pictures", "Windows Spotlight", "Cloud photos", { text: "Future providers", future: true }] },
      { title: "Generation", steps: ["Choose a style", "Generate a new version", "Show progress and errors"] },
      { title: "Control", steps: ["Apply automatically or review", "Keep or discard", { text: "Return to the previous look", highlight: true }] },
    ],
    caption: "A simplified view of the personalization system, recreated for this case study.",
  },
  tradeoffs: {
    title: "Questions worked through with engineering",
    caption: "Open questions and how the design handled them",
    columns: ["Open question", "Design consideration"],
    rows: [
      ["What happens if generation fails?", "Clear, recoverable errors that keep the current wallpaper in place"],
      ["Should results apply automatically?", "Offer both paths and remember the person’s choice"],
      ["How do new sources join later?", "Treat every source as a provider in the same model"],
      ["Does it fit the Windows design system?", "Review components early with design-system partners"],
    ],
  },
  chartData: {
    metrics: [
      {
        label: "Clearer direction",
        statusLabel: "QUALITATIVE · SELF-REPORTED",
        detail: "Prototypes and shared principles gave partner teams one direction to work from.",
      },
      {
        label: "Less rework",
        statusLabel: "QUALITATIVE · SELF-REPORTED",
        detail: "Aligning early with engineering and the design system surfaced constraints before build.",
      },
      {
        label: "Faster iteration",
        statusLabel: "QUALITATIVE · SELF-REPORTED",
        detail: "Interactive prototypes replaced static reviews for generative states.",
      },
      {
        label: "Release and usage",
        statusLabel: "NOT YET MEASURED",
        detail: "Adoption, success rate and satisfaction will be added once data can be shared.",
      },
    ],
  },
  outcomesTitle: "Impact so far",
  deepDives: [
    {
      id: "research-signals",
      title: "Research signals used",
      description:
        "The work drew on secondary research about appetite for personalization, customizable components, satisfaction and feature parity. Deeper primary research is a next step.",
    },
  ],
  sections: [
    {
      id: "opportunity",
      number: "01",
      title: "The opportunity",
      paragraphs: [
        "Personalizing Windows used to mean picking a picture. Now pictures come from many places — your own files, Windows Spotlight, cloud photos — and generative AI can restyle any of them.",
        "Adding AI changes more than a feature list. It changes how people discover options, how long they wait, and how much they trust the result on their own desktop.",
        "As Senior Designer, I led the design of the Settings revamp and AI wallpaper experience: running design sprints, shaping end-to-end flows, building prototypes and aligning partner teams.",
        "How might we make AI personalization feel discoverable, controllable and truly native to Windows?",
      ],
      assets: [
        { id: "context-map", title: "Where personalization lives", description: "The surfaces and sources involved.", src: "assets/case-studies/06-windows-ai-personalization/images/context-map.svg", diagram: true, width: 1356, height: 1044 },
      ],
      transformation: true,
      // Right after the "shift at a glance" table. The account in the
      // sidebar is blurred in this copy.
      transformationAssets: [
        {
          id: "before-settings",
          title: "Before",
          description: "Background settings before the revamp: Picture, Solid colour and Slideshow, with a row of recent images.",
          src: "assets/case-studies/06-windows-ai-personalization/images/compare-before.jpg?v=2",
          alt: "Before: Background settings with Picture, Solid colour and Slideshow options and a row of recent images.",
          width: 1500,
          height: 845,
        },
      ],
    },
    {
      id: "problem",
      number: "02",
      title: "What stood in the way",
      paragraphs: [
        "Early reviews and heuristic evaluation pointed to five gaps between the vision and the experience.",
      ],
      findingsTitle: "Five gaps to close",
      findings: [
        ["Hard to discover", "AI restyling was easy to miss, so people would never reach it."],
        ["Silent waiting", "Loading and in-between generation states were undefined."],
        ["Unclear control", "Whether results should apply automatically or wait for review was unresolved."],
        ["Scattered sources", "Each picture source needed its own rules, with no shared model."],
        ["Platform fit", "The design had to work within Windows components and technical limits."],
      ],
      assets: [
        {
          id: "before-after",
          title: "Current state",
          description: "Before and after comparison.",
          width: 1500,
          height: 845,
          compare: {
            before: { src: "assets/case-studies/06-windows-ai-personalization/images/compare-before.jpg?v=2", alt: "Before: Background settings with Picture, Solid colour and Slideshow options and a row of recent images." },
            after: { src: "assets/case-studies/06-windows-ai-personalization/images/compare-after.jpg?v=2", alt: "After: Background settings with one source menu (Picture, Spotlight, OneDrive Photos, Folder slideshow, Solid color), recent images, and options to reimagine the background with a prompt or create one with Copilot." },
          },
        },
      ],
      deepDiveIds: ["research-signals"],
    },
    {
      id: "strategy",
      number: "03",
      title: "From problems to principles",
      paragraphs: [
        "Personalization is a system, not a list of settings. Treating it that way let us design one experience that could grow with new sources and new AI capabilities.",
      ],
      evidenceMatrix: true,
      principles: true,
    },
    {
      id: "solution",
      number: "04",
      title: "Designing the experience",
      // Slideshow right under the chapter title (same deck as the source model).
      leadAssets: [
        {
          id: "settings-flow",
          title: "Background settings, step by step",
          description: "From the Personalization page to choosing a source, a collection and what happens when a download fails.",
          width: 2400,
          height: 1350,
          loop: {
            interval: 3500,
            frames: [
              { src: "assets/case-studies/06-windows-ai-personalization/images/flow-01.jpg", label: "PERSONALIZATION", alt: "The Personalization page in Settings, with themes and image collections to apply and links to Background, Colors, Themes and more." },
              { src: "assets/case-studies/06-windows-ai-personalization/images/flow-02.jpg", label: "SPOTLIGHT COLLECTION", alt: "Background settings with Slideshow and the Spotlight source: a Travel - India collection, its images, and options to reimagine the background with a prompt or create one with Copilot." },
              { src: "assets/case-studies/06-windows-ai-personalization/images/flow-03.jpg", label: "DOWNLOAD FAILED", alt: "Background settings with a 'Spotlight download failed' banner, a Try again button and the Microsoft Design - Landscapes library." },
              { src: "assets/case-studies/06-windows-ai-personalization/images/flow-04.jpg", label: "SOURCE MENU", alt: "Background settings with two menus open: Picture, Solid color or Slideshow, and the source list Spotlight, OneDrive Photos or Folder with images." },
            ],
          },
        },
      ],
      paragraphs: ["Four connected decisions bring the strategy into Settings."],
      features: true,
      architecture: true,
    },
    {
      id: "execution",
      number: "05",
      title: "Working across teams",
      paragraphs: [
        "The work spanned Windows Settings, the Windows design system, search, cloud storage, productivity and engineering partners. I ran design sprints, reviewed components early and worked through feasibility, dependencies and edge cases together.",
        "The core journeys and major flows were complete in early 2026, with an early internal build following. Refinement continued on edge cases, error handling and what happens after generation.",
        "All of this exploration pointed to a natural next step: a personalization agent. Instead of moving through settings, people could simply describe what they want, and the agent would find, restyle and apply a background for them, while keeping the same ways to review, keep or undo.",
      ],
      assets: [
        {
          id: "agent-concept",
          title: "Personalization agent",
          description: "Concept film: a personalization agent that restyles and applies a background on request.",
          tag: "CONCEPT",
          video: "assets/showcase/windows-ai-personalization/gallery-01.mp4?v=2",
          poster: "assets/showcase/windows-ai-personalization/gallery-01-poster.jpg",
          videoLabel: "Concept film: an assistant suggests desktop themes from an article and from family photos, then applies the chosen look.",
          width: 1920,
          height: 1080,
        },
      ],
      tradeoffs: true,
    },
    {
      id: "outcome",
      number: "06",
      title: "Outcome and reflection",
      paragraphs: [
        "The project gave partner teams a clear, shared direction for AI personalization. Release status and usage results are not yet confirmed, so the impact below stays qualitative.",
        "What I learned: the value of an AI feature depends on discoverability, feedback and control, not only on what the model can do. Aligning early with the design system and engineering avoids surprises later. And generative states are best explored in prototypes, not static screens.",
      ],
      outcomes: true,
    },
  ],
};
