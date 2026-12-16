// Cursor Configurator (project 12, slug kept as "ai-design-tooling" so links stay).
// Local draft case study.
//
// Structure follows the PROJECT-12 "lab" layout from the Portfolio Works studio
// handoff (claud handoff/MSFT project asset.zip, app/content/projects/project-12):
// At a glance, then 01 Executive overview and my contribution, 02 Design
// strategy, 03 Exploration and evolution, 04 The experience and its behaviour,
// 05 Outcomes and recognition, 06 Reflection. The layout's publication
// checklist is kept here, admin-only, and never rendered.
//
// Framing: a side project of the Windows personalization sprint, where the
// cursor is one of the "ingredients" of a personal look.
//
// Sources:
// - PROJECT-12 dossier, summary and case study (role, maturity, the adoption
//   reflection, principles; "Cursor Builder" in the sources is this tool).
// - The cursor plan of record I wrote (cursor presentation/CURSOR_POR.md),
//   used only at a high level.
// - The cursor presentation boards and the tool itself
//   (assets/showcase/ai-cursor-creator.js).
//
// Public-safe rules (dossier: SANITIZE HEAVILY): no colleague or team names,
// internal bugs, code names, repositories, prompts, telemetry, targets,
// timelines or roadmap items. Only publicly visible Windows behaviour is
// described as the current state. Nothing shipped in Windows; time saved,
// active users and adoption were never measured, so none are claimed.
//
// Publication checklist (admin only, from the PROJECT-12 layout):
// [ ] Product/manager approval for the public description (Windows clearance).
// [ ] Legal/IP review for screenshots, prototypes and metrics; the desktop
//     preview image shows third-party characters.
// [ ] Confirm "Cursor Configurator" is fine as a public name.
// [ ] Every metric has a source, timeframe and measurement status (none claimed).
// [ ] Team contribution is separated from individual contribution.
// [ ] Internal links, code names, telemetry and customer data are removed.
// [ ] Accessibility: captions, alt text, reduced-motion fallback.
window.portfolioCaseStudies = window.portfolioCaseStudies || {};
window.portfolioCaseStudies["ai-design-tooling"] = {
  slug: "ai-design-tooling",
  projectTitle: "Cursor Configurator",
  displayTitle: "YOUR WALLPAPER, YOUR CURSOR",
  category: "Design Technology",
  year: "2025 — 2026",
  tagline: "Windows personalization lab — From an AI experiment to a cursor that fits the look",
  summary:
    "A side project of the Windows personalization sprint. I built an AI-assisted tool that turns any wallpaper into a matching cursor set, and learned that a working tool is only the start: impact comes from adoption, not from how many tools you build.",
  status: "draft",
  publishReady: false,
  layout: "flagship",
  hero: {
    src: null,
    video: "assets/showcase/ai-cursor-creator/gallery-01.mp4?v=3",
    poster: "assets/showcase/ai-cursor-creator/gallery-01-poster.jpg",
    videoLabel: "Prototype film: from a wallpaper to a matching cursor set",
    assetId: "hero — Cursor Configurator prototype film",
    alt: "Screen recording of Cursor Configurator: uploading a wallpaper, picking accent colours and previewing the recoloured cursors on the desktop.",
    referenceOnly: true,
    width: 1698,
    height: 1080,
  },
  metadata: [
    { label: "Organisation", value: "Microsoft" },
    { label: "Context", value: "Side project of the Windows personalization sprint" },
    { label: "Year", value: "2025 — 2026" },
    { label: "Role", value: "Builder and design technologist" },
    { label: "Tools", value: "Claude · VS Code · Figma" },
    { label: "Status", value: "Exploratory prototype" },
    {
      label: "Services",
      value: "Landscape research, direction brief, flow design, AI-assisted prototyping, reflection",
    },
  ],
  prototype: {
    title: "Try it: your wallpaper, your cursor",
    text: "A browser version of the desktop tool. Pick a wallpaper, recolour the full cursor set, try it on a desktop scene and download it for Windows.",
    cta: "TRY THE PROTOTYPE",
    href: "prototypes/cursor-configurator/",
    chapter: "outcomes",
  },
  atAGlance: {
    title: "At a glance",
    items: [
      {
        label: "The challenge",
        text: "Wallpaper, accent colour and theme can all follow your choices. The cursor, on screen every second, stays the same.",
      },
      {
        label: "My contribution",
        points: [
          "Mapped what people can change about the cursor today",
          "Wrote a direction brief for cursor personalization",
          "Built a working tool with Claude and VS Code",
          "Reflected on adoption and shifted to shared problems",
        ],
      },
      {
        label: "The approach",
        points: [
          "Treat the cursor as an ingredient of the look",
          "Validate the shared problem before building",
          "Keep the cursor visible: contrast before colour",
        ],
      },
      { label: "The direction", text: "A cursor that follows the wallpaper and theme people choose." },
      { label: "Status", text: "Exploratory prototype; not shipped in Windows." },
      { label: "Outcome", text: "A working tool and a direction. Time saved and adoption were not measured." },
      { label: "Reflection", text: "Impact is adoption, not volume." },
    ],
  },
  transformation: {
    title: "Current state and direction",
    caption: "How the cursor changes when it becomes part of personalization",
    columns: ["Today in Windows", "Direction"],
    rows: [
      ["Cursor settings split across three places", "One place for everything about how the cursor looks"],
      ["Size and a few colours in modern Settings", "Full cursor sets, presets and an outline for visibility"],
      ["Whole cursor sets only in the legacy Mouse Properties dialog", "Pick and preview a full set in modern Settings"],
      ["The cursor ignores theme, wallpaper and accent colour", "The cursor follows the look people choose"],
      ["Variety means downloads and manual installs", "Variety that is built in and easy to undo"],
    ],
  },
  evidenceMatrix: {
    title: "Decision framework",
    caption: "What I found, how the design responds and the value it aims for",
    columns: ["What I found", "Design response", "Intended value"],
    rows: [
      [
        "People don’t know which setting changes the cursor",
        "Bring cursor appearance into Personalization, next to wallpaper and colours",
        "Found where people already shape their look",
      ],
      [
        "Matching a cursor to a wallpaper means guessing colours",
        "Pick accent colours from the wallpaper itself",
        "A match in seconds instead of trial and error",
      ],
      [
        "Attractive colours can make the cursor hard to find",
        "Favour high-contrast colours and keep a separate stroke",
        "Personal without losing visibility",
      ],
      [
        "A cursor is hard to judge as a small icon",
        "Preview the set on a real desktop before applying",
        "Confidence before committing",
      ],
      [
        "Custom sets are hard to remove",
        "One click to apply, one click back to default",
        "Safe to try things",
      ],
    ],
  },
  principles: [
    {
      title: "Problem before tool",
      description: "Validate that a problem is shared before building something to solve it.",
    },
    {
      title: "Part of the look",
      description: "The cursor should follow the wallpaper, theme and colours people choose.",
    },
    {
      title: "Visible first",
      description: "Personal colour never comes at the cost of finding the pointer.",
    },
    {
      title: "Adoption is the outcome",
      description: "A tool only matters when it fits how people already work.",
    },
  ],
  features: [
    {
      title: "A palette from your wallpaper",
      paragraphs: [
        "Upload a wallpaper or any photo and the tool picks up to three accent colours. It favours vivid, high-contrast and clearly different hues, so the colours work as a cursor and not just as a swatch.",
      ],
      assets: [
        {
          id: "logic-flow",
          title: "Scenario walkthrough",
          description: "Upload a photo, pick its accent colours, recolour a cursor set, then preview and apply it.",
          src: "assets/showcase/ai-cursor-creator/gallery-02.jpg",
          width: 2000,
          height: 1298,
          fit: "natural",
        },
      ],
    },
    {
      title: "A whole set, recoloured",
      paragraphs: [
        "A cursor set is more than an arrow: text select, link select, busy, resize and more. The tool recolours the full Windows set at once. Body, stroke and shadow are mapped separately, so edges stay crisp in the new colours.",
      ],
      walkthroughTitle: "What changes",
      walkthrough: [
        "Body colour from the main accent",
        "Stroke for contrast on any background",
        "Shadow kept soft, so the cursor still lifts off the page",
      ],
      assets: [
        {
          id: "before-pack",
          title: "Before: the original Windows set",
          description: "The legacy Mouse Properties dialog and the original cursor files.",
          src: "assets/showcase/ai-cursor-creator/gallery-03.jpg",
          width: 2000,
          height: 1298,
        },
        {
          id: "after-pack",
          title: "After: a new dual-tone set",
          description: "The recoloured set in three colours, on grey, black and white backgrounds.",
          src: "assets/showcase/ai-cursor-creator/gallery-04.jpg",
          width: 2000,
          height: 1298,
        },
      ],
    },
    {
      title: "Preview, then apply",
      paragraphs: [
        "A desktop preview switches cursors as you point at text, links and window edges, and a live view shows the set on your own wallpaper. It applies in one click, and going back to the default is just as quick.",
      ],
      assets: [
        {
          id: "desktop-preview",
          title: "Desktop preview",
          description: "Two themed desktops with cursors recoloured to match each wallpaper.",
          src: "assets/showcase/ai-cursor-creator/gallery-05.jpg",
          width: 2000,
          height: 1298,
          fit: "natural",
        },
      ],
    },
  ],
  chartData: {
    metrics: [
      {
        label: "Faster experimentation",
        statusLabel: "QUALITATIVE · SELF-ASSESSED",
        detail: "Building with AI let me test the wallpaper idea as a working tool instead of static screens.",
      },
      {
        label: "Limited adoption",
        statusLabel: "QUALITATIVE · HONEST REFLECTION",
        detail: "The tool worked for me, but overlapped with other experiments and saw limited use beyond my own work.",
      },
      {
        label: "Time saved and usage",
        statusLabel: "NOT MEASURED",
        detail: "No time-saved, active-user or adoption data exists for this prototype.",
      },
    ],
  },
  outcomesTitle: "What it added up to",
  deepDives: [
    {
      id: "settings-today",
      title: "Where cursor settings live today",
      description:
        "In Windows 11, Settings > Accessibility > Mouse pointer and touch offers size and a few colour styles. Settings > Bluetooth & devices > Mouse links out to the legacy Mouse Properties dialog, which is still the only place to pick a full cursor scheme or change individual cursors (.cur and .ani files). Anything else means downloading a third-party pack and installing it by hand.",
    },
    {
      id: "signals",
      title: "How I evaluated the work",
      description:
        "This draws on my own landscape review and assessment, plus feedback from the sprint team and learning groups. There was no formal user or adoption study, and the prototype was not released.",
    },
  ],
  sections: [
    {
      id: "overview",
      number: "01",
      title: "Executive overview and my contribution",
      // Image box under the title. Add `src` (and width/height) once the image is ready.
      leadAssets: [
        {
          id: "overview-image",
          title: "Where it started",
          description: "Where it started: the ingredients of a personal look, scattered cursor settings, and the questions that followed.",
          width: 2400,
          height: 1350,
          // Same stacked slideshow as the Windows case study ("Background settings, step by step").
          // BEFORE PUBLISHING: the third slide shows Spider-Man and Bumblebee artwork (third-party characters).
          loop: {
            interval: 5000,
            frames: [
              { src: "assets/case-studies/12-ai-design-tooling/images/overview-ingredients.jpg", label: "OVERVIEW", alt: "Ingredients of a personal look: wallpaper, icons, cursors, accent colours, layouts and panels, surfaces and sound." },
              { src: "assets/case-studies/12-ai-design-tooling/images/overview-fragmented.jpg", label: "OVERVIEW", alt: "Cursor settings split across four places in Windows: Personalization, Accessibility, Bluetooth and devices, and the legacy Mouse properties dialog." },
              { src: "assets/case-studies/12-ai-design-tooling/images/overview-questions.jpg", label: "OVERVIEW", alt: "Four questions: can a cursor have more than one colour, what about a cursor can be customised, can AI generate cursors, and how do you match a cursor to a theme." },
            ],
          },
        },
      ],
      blocks: [
        {
          title: "Executive summary",
          paragraphs: [
            "In the Windows personalization sprint we broke a personal look into its ingredients: wallpaper, icons, cursors, accent colours, layouts and panels, surfaces and sound. The cursor was the one people couldn’t really change.",
            "Alongside the main sprint, I took it on as a side project. I mapped the cursor landscape, wrote a direction brief and built a working tool with Claude and VS Code that turns any wallpaper into a matching cursor set.",
            "The tool sped up how fast I could test the idea. The more important outcome was the reflection: tools built alone, for one person, don’t automatically become team-scale impact.",
          ],
        },
        {
          title: "Why this matters",
          paragraphs: [
            "The cursor is on screen every second you use a PC, yet it looks much as it did a decade ago. A personal look isn’t finished while the smallest, most visible piece ignores it.",
          ],
        },
        {
          title: "The problem",
          points: [
            "Cursor settings are split across Accessibility, Mouse and a legacy dialog.",
            "Modern Settings offers size and a few colours, not full cursor sets.",
            "The cursor ignores theme, wallpaper and accent colour.",
            "Restyling a full set by hand is slow, and attractive colours can be hard to see.",
          ],
        },
        {
          title: "My role and ownership",
          points: [
            "Mapped where cursor settings live and what each one changes.",
            "Wrote the direction brief for cursor personalization.",
            "Designed the flow in Figma and built the tool with Claude and VS Code.",
            "Reflected on adoption and overlap, and shifted to shared problems.",
          ],
        },
      ],
      transformation: true,
      deepDiveIds: ["settings-today"],
    },
    {
      id: "strategy",
      number: "02",
      title: "Design strategy",
      blocks: [
        {
          title: "Research and evidence",
          points: [
            "A review of every cursor setting in Windows 11 and what it really changes.",
            "A look at how people get more today: third-party packs, installed by hand.",
            "High downloads and adoption of third-party cursor sources such as RW Designer, Custom Cursor and Rainmeter.",
          ],
        },
        {
          title: "Strategy",
          paragraphs: [
            "The brief brings cursor appearance into Personalization, adds curated presets and an outline for visibility, and lets the cursor follow light or dark mode and the accent colour. Accessibility sits at the centre: every style has to stay easy to find on light, dark and busy backgrounds.",
            "It deliberately leaves out a full cursor editor and importing unknown packs.",
          ],
        },
      ],
      evidenceMatrix: true,
      principles: true,
    },
    {
      id: "exploration",
      number: "03",
      title: "Exploration and evolution",
      paragraphs: [
        "The sprint brief started from one request: “Create a custom cursor that matches this wallpaper.” Before building, I turned it into four questions.",
      ],
      blocks: [
        {
          title: "Four questions that shaped the work",
          points: [
            "Colour: can a cursor have more than one colour?",
            "Depth: which parts of a cursor can people really customize?",
            "AI: can AI help create a cursor set, not just pick one?",
            "Theme: how do you match a cursor to a wallpaper or theme?",
          ],
        },
      ],
      findingsTitle: "Pivotal decisions",
      findings: [
        ["Start from the wallpaper", "Begin with the picture people already chose, rather than a blank colour picker."],
        ["Recolour a complete set", "Every cursor shape and click point stays as Windows designed it; only the colour is new."],
        ["Judge it in place", "Preview the result on a desktop, not as icons in a list."],
      ],
    },
    {
      id: "experience",
      number: "04",
      title: "The experience and its behaviour",
      paragraphs: [
        "I designed the flow in Figma, then built it as a working Windows desktop app with Claude and VS Code. Building it was faster than describing it, and the team could try it instead of imagining it.",
      ],
      features: true,
    },
    {
      id: "outcomes",
      number: "05",
      title: "Outcomes",
      paragraphs: [
        "The result is a working prototype and a clear direction, not a shipped feature. No time-saved, usage or adoption data was collected, so the outcome stays qualitative.",
      ],
      outcomes: true,
      deepDiveIds: ["signals"],
    },
    {
      id: "reflection",
      number: "06",
      title: "Reflection",
      blocks: [
        {
          title: "What I learned",
          points: [
            "Impact is adoption, not volume. A tool that works for me doesn’t automatically fit how others work.",
            "Similar tools were being built in parallel; looking for shared problems first avoids duplication.",
            "Experimentation needs security, approved tools and clear ownership to grow beyond one person’s desk.",
            "The smallest surface can decide whether a look feels finished.",
          ],
        },
        {
          title: "What I’d explore next",
          paragraphs: [
            "Possibilities, not plans: a cursor that follows light and dark mode on its own, an outline that keeps any colour visible, and testing the flow with people outside the sprint team.",
          ],
        },
      ],
    },
  ],
};
