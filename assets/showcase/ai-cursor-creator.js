// Cursor Configurator: quick project preview (draft).
// Sources: the tool itself (accent-extractor-main: a Windows desktop app built
// with Electron) and assets/case-studies/12-ai-design-tooling/case-study-data.js,
// where it is the "AI-assisted asset builder".
// The tool does not generate cursors with AI: it extracts a palette from a photo
// with a clustering algorithm and recolours an existing cursor pack. AI was used
// to build it (Claude, VS Code). Use and time saved were never measured, so the
// outcome stays qualitative and no adoption is claimed.
//
// BEFORE PUBLISHING: confirm "Cursor Configurator" is fine to show publicly and
// whether this is Microsoft or personal work.
//
// Gallery: the demo recording, then the four numbered boards from
// assets/Project Images/Cursor (converted to JPEG). The demo is sped up to
// 1:30 (about 1.94x) with music: "April Showers" by HoliznaCC0, from the album
// "Spring at last (LOFI TAPE)" on Free Music Archive, CC0 1.0 (no credit
// required), faded out over the last 3 seconds. It starts muted; visitors
// turn the sound on.
// BEFORE PUBLISHING: gallery-05 shows Spider-Man and Bumblebee artwork
// (third-party characters).
window.portfolioShowcase = window.portfolioShowcase || {};
window.portfolioShowcase["ai-cursor-creator"] = {
  slug: "ai-cursor-creator",
  status: "draft",
  pageTitle: "Cursor Configurator",
  title: "Your wallpaper, your cursor",
  year: "2025 — 2026",
  area: { label: "WINDOWS PERSONALIZATION / ", value: "Desktop tool" },
  category: "Design Technology",
  intro:
    "A desktop tool that turns any photo into a matching Windows cursor set: it picks accent colours from the image, recolours a full cursor pack, previews it on a desktop and applies it in one click. I built it with AI-assisted coding as part of my AI tooling experiments.",
  gallery: [
    {
      type: "video",
      src: "assets/showcase/ai-cursor-creator/gallery-01.mp4?v=3",
      audio: true,
      poster: "assets/showcase/ai-cursor-creator/gallery-01-poster.jpg",
      fit: "contain",
      background: "#000000",
      label: "Demo: from a photo to a matching cursor set",
      alt: "Screen recording of Cursor Configurator: uploading a wallpaper image, picking accent colours and previewing the recoloured cursors on the desktop.",
    },
    {
      type: "image",
      src: "assets/showcase/ai-cursor-creator/gallery-02.jpg",
      fit: "contain",
      background: "#f0ebe7",
      label: "The end-to-end logic flow",
      alt: "Flow diagram: upload an image, analyse its accent colours, generate assets, match a theme, then preview and apply a cursor set.",
    },
    {
      type: "image",
      src: "assets/showcase/ai-cursor-creator/gallery-03.jpg",
      fit: "contain",
      background: "#f6f2ef",
      label: "Before: the original Windows pack",
      alt: "The Windows Mouse Properties dialog and the list of original cursor files.",
    },
    {
      type: "image",
      src: "assets/showcase/ai-cursor-creator/gallery-04.jpg",
      fit: "contain",
      background: "#f5f1ee",
      label: "After: the new dual-tone pack",
      alt: "The new cursor set in three colours, shown on grey, black and white backgrounds.",
    },
    {
      type: "image",
      src: "assets/showcase/ai-cursor-creator/gallery-05.jpg",
      fit: "contain",
      background: "#f5f1ee",
      label: "Desktop preview: the cursor matches the wallpaper",
      alt: "Two themed desktops with cursors recoloured to match each wallpaper.",
    },
  ],
  facts: [
    { label: "ROLE", text: "Designer and builder, from concept to working tool." },
    { label: "TOOLS", text: "Built with Claude and VS Code, as a Windows desktop app." },
    { label: "SCOPE", text: "Palette extraction, cursor recolouring, in-context preview, and export or apply to Windows." },
  ],
  glanceTitle: "AT A GLANCE",
  glance: [
    {
      title: "The challenge",
      text: "A desktop theme can follow your wallpaper, but the cursor usually doesn’t. Restyling a full cursor set by hand is slow, and colours that look good can still be hard to see.",
      bullets: [
        "A full Windows cursor set has more than a dozen cursors, each in several sizes.",
        "Picked colours need to stay readable on dark and light themes.",
        "It’s hard to judge a cursor until you see it on a real desktop.",
      ],
    },
    {
      title: "My contribution",
      bullets: [
        "Designed and built the tool end to end with AI-assisted coding.",
        "Defined how colours are picked from a photo and mapped onto a cursor.",
        "Designed the preview views and the export and apply flow.",
      ],
    },
    {
      title: "How it works",
      bullets: [
        "Drop in a photo; it picks up to three vivid, distinct accent colours.",
        "Load a cursor pack; each cursor’s body, stroke and shadow can be recoloured.",
        "Choose one, two or three colours, set the outline, size and transparency.",
        "Export a ready-to-install pack, or apply it to Windows directly.",
      ],
    },
    {
      title: "The design direction",
      bullets: [
        "Automatic by default: colours come from the photo, with a manual override.",
        "Readability first: colour picking favours contrast, and the outline adapts to dark or light themes.",
        "See it in context before applying, not just as a grid of icons.",
      ],
    },
    {
      title: "Execution and status",
      bullets: [
        "A working tool, used in my own practice.",
        "A working slice of a wider idea: personalising the whole desktop from one photo.",
        "Adoption beyond my own work was limited.",
      ],
    },
    {
      title: "Outcome",
      bullets: [
        "A manual, file-by-file task became fast and repeatable (qualitative, self-assessed).",
        "Time saved and usage were not measured.",
      ],
    },
    {
      title: "Reflection",
      bullets: [
        "Building fast with AI is easy; building something others adopt is the real work.",
        "Validate that a problem is shared before building a tool for it.",
      ],
    },
  ],
  movesTitle: "KEY MOVES",
  moves: [
    {
      context: "Matching a cursor to a wallpaper meant guessing colours",
      title: "A palette from your photo",
      text: "The tool picks up to three accent colours, favouring vivid, high-contrast and clearly different hues.",
    },
    {
      context: "Recoloured cursors can lose their crisp edges",
      title: "Three colour zones",
      text: "Body, stroke and shadow are mapped separately, so smooth edges survive the new colours.",
    },
    {
      context: "A cursor is hard to judge as an icon",
      title: "See it before you apply it",
      text: "A desktop preview switches cursors as you point at text, links and window edges, and a live view shows them on your wallpaper.",
    },
  ],
  fullCaseStudy: {
    href: "project.html?preview=ai-design-tooling",
    label: "READ THE FULL CASE STUDY",
  },
};
