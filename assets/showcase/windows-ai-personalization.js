// Windows AI Personalization: quick project preview (draft).
// Source: assets/case-studies/06-windows-ai-personalization/case-study-data.js,
// rewritten for recruiters. No colleague names, internal code names, links,
// telemetry or roadmap dates. Impact stays qualitative; nothing here is a
// measured result.
//
// Gallery: from assets/Personalisation_Gallery, resized for the web (video
// re-encoded to 1080p, no sound). The video plays to the end before the gallery moves on.
// BEFORE PUBLISHING: confirm the concept work may be shown publicly, and replace
// the video if needed: it shows third-party brand content (an F1 team article).
window.portfolioShowcase = window.portfolioShowcase || {};
window.portfolioShowcase["windows-ai-personalization"] = {
  slug: "windows-ai-personalization",
  status: "draft",
  pageTitle: "Windows AI Personalization",
  title: "Personal, on purpose",
  year: "2025 — 2026",
  area: { label: "WINDOWS / ", value: "Settings & AI wallpaper" },
  category: "AI Product Design",
  intro:
    "Making AI-powered personalization feel discoverable, controllable and native to Windows, from choosing a wallpaper source to restyling it with generative AI.",
  gallery: [
    {
      type: "video",
      src: "assets/showcase/windows-ai-personalization/gallery-01.mp4?v=2",
      audio: true,
      poster: "assets/showcase/windows-ai-personalization/gallery-01-poster.jpg",
      fit: "contain",
      background: "#000000",
      label: "Concept film: an AI assistant that personalizes the desktop",
      alt: "Concept film: an assistant suggests desktop themes from an article and from family photos, then applies the chosen look.",
    },
    {
      type: "image",
      src: "assets/showcase/windows-ai-personalization/gallery-02.jpg",
      fit: "contain",
      background: "linear-gradient(#888b6b, #ddefc5)",
      label: "Settings: a photo slideshow with AI styles",
      alt: "Windows Settings, Personalization > Background: a recommended photo slideshow and a row of AI styles such as anime, oil painting and watercolour.",
    },
    {
      type: "image",
      src: "assets/showcase/windows-ai-personalization/gallery-03.jpg",
      fit: "contain",
      background: "linear-gradient(#5889f1, #d3e7e0)",
      label: "Personalization assistant on the desktop",
      alt: "A personalization panel on the Windows desktop with Spotlight, picture and colour options, Restyle with AI and a lock screen toggle.",
    },
    {
      type: "image",
      src: "assets/showcase/windows-ai-personalization/gallery-04.jpg?v=2",
      label: "Concept: restyling a photo in a chat with the assistant",
      alt: "Concept: in a Copilot chat, the personalization agent turns a family photo into a watercolour, with options to set it as the wallpaper.",
    },
    {
      type: "image",
      src: "assets/showcase/windows-ai-personalization/gallery-05.jpg",
      fit: "contain",
      background: "#efefef",
      label: "Directions explored",
      alt: "Three directions explored: Spotlight and Bing images as wallpaper, generated apps and widgets, and agent-led personalization.",
    },
  ],
  facts: [
    { label: "ROLE", text: "Senior Designer, leading the Settings revamp and the AI wallpaper experience." },
    { label: "TEAM", text: "Worked with Settings, design system, search, cloud storage and engineering partners." },
    { label: "SCOPE", text: "Picture sources, generative restyling, waiting states and apply controls in Windows Settings." },
  ],
  glanceTitle: "AT A GLANCE",
  glance: [
    {
      title: "The challenge",
      text: "Wallpapers now come from many places, and generative AI can restyle any of them. That changes how people discover options, how long they wait and how much they trust the result.",
      bullets: [
        "AI restyling was easy to miss.",
        "Waiting for a generated result felt silent and uncertain.",
        "It was unclear whether results should apply on their own.",
        "Each picture source followed its own rules.",
      ],
    },
    {
      title: "My contribution",
      bullets: [
        "Led the design of the Settings revamp and AI wallpaper experience.",
        "Ran design sprints and shaped end-to-end flows.",
        "Built interactive prototypes for the generative states.",
        "Aligned partner teams on one direction.",
      ],
    },
    {
      title: "The approach",
      bullets: [
        "Heuristic review of the existing experience, which surfaced five gaps.",
        "Secondary research on appetite for personalization.",
        "Turned each gap into a design principle and a design decision.",
      ],
    },
    {
      title: "The design direction",
      bullets: [
        "One model for local pictures, Windows Spotlight, cloud photos and future sources.",
        "Restyling offered inside the wallpaper flow, where people already are.",
        "Designed loading, progress, notification and error states.",
        "A clear choice between applying automatically and reviewing first.",
      ],
    },
    {
      title: "Execution and status",
      bullets: [
        "Core journeys and major flows complete; refinement continued on edge cases and errors.",
        "Release status not yet confirmed.",
      ],
    },
    {
      title: "Outcome",
      bullets: [
        "Gave partner teams one shared direction for AI personalization (qualitative, self-reported).",
        "Early alignment with engineering and the design system surfaced constraints before build.",
        "Usage results not yet measured.",
      ],
    },
    {
      title: "Reflection",
      bullets: [
        "An AI feature is only as good as its discoverability, feedback and control.",
        "Generative states are best explored in prototypes, not static screens.",
      ],
    },
  ],
  movesTitle: "REFLECTION",
  moves: [
    {
      context: "AI restyling was hard to find",
      title: "Restyling lives where people choose their wallpaper",
      text: "Take a picture you already like and explore new looks from it, without a separate AI destination.",
    },
    {
      context: "Waiting for generation felt like a black box",
      title: "Every moment of the wait is designed",
      text: "Loading, progress, notifications when someone leaves the page, and clear, recoverable errors.",
    },
    {
      context: "Results could override a person’s choice",
      title: "People decide what reaches their desktop",
      text: "Apply automatically or review first, keep or discard, and return to the previous look at any time.",
    },
  ],
  fullCaseStudy: {
    href: "project.html?preview=windows-ai-personalization",
    label: "READ THE FULL CASE STUDY",
  },
};
