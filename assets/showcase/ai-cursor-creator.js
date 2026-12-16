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
  prototype: { label: "TRY THE PROTOTYPE", href: "prototypes/cursor-configurator/" },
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
  // Overview band: a sentence-start label, a short headline that finishes it,
  // and one line of detail. "SO THAT" states the intent, not a measured result.
  facts: [
    { label: "I BUILT", title: "Concept to working tool", text: "As designer and builder." },
    { label: "SO THAT", title: "Your cursor matches your wallpaper", text: "A slow, file-by-file job becomes quick and repeatable." },
  ],
  // Quick look: a one-minute summary that points to the full case study.
  // The problem, three key decisions (moves) and the outcome; the rest
  // (approach, execution, reflection) lives in the case study.
  quickLook: {
    readTime: "1 MIN READ",
    caseStudyReadTime: "4 MIN READ",
    problem:
      "A desktop theme can follow your wallpaper, but the cursor usually doesn’t. Restyling a full cursor set by hand is slow, and colours that look good can still be hard to see.",
    // Project glance card: role, platform, partners and reflection, taken from
    // the case study. Why it mattered = problem; approach = the decisions;
    // outcome = the stills deck plus the landed points.
    card: {
      summary: "A desktop tool that turns any photo into a matching Windows cursor set.",
      tags: ["Designer and builder", "Design Technology", "AI-assisted coding"],
      meta: [{ label: "Platform", value: "Windows desktop" }, { label: "Year", value: "2025 — 2026" }],
      partnersLabel: "Built with",
      partners: ["Claude", "VS Code"],
      reflection: [
        "Impact is adoption, not volume.",
        "Looking for shared problems first avoids building the same tool twice.",
        "The smallest surface can decide whether a look feels finished.",
      ],
    },
    decisionsTitle: "Three key decisions",
    landed: [
      "A working tool, used in my own practice.",
      "A manual, file-by-file task became fast and repeatable (self-assessed).",
      "Adoption beyond my own work was limited; time saved wasn’t measured.",
    ],
  },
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
