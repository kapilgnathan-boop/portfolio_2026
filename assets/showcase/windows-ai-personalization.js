// Windows AI Personalization: quick look (a one-minute summary of the case study).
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
  // Quick look: a one-minute summary that points to the full case study.
  // The problem, three key decisions (moves) and where it landed; the rest
  // (approach, execution, reflection) lives in the case study.
  quickLook: {
    readTime: "1 MIN READ",
    caseStudyReadTime: "6 MIN READ",
    problem:
      "Wallpapers now come from many places, and generative AI can restyle any of them. But restyling was easy to miss, the wait for a result felt silent, and people couldn’t tell whether a result would replace their wallpaper on its own.",
    decisionsTitle: "Three key decisions",
    landed: [
      "Core journeys and major flows are complete; edge cases and errors were still being refined.",
      "Gave partner teams one shared direction for AI personalization (self-reported).",
      "Release and usage results are not measured yet.",
    ],
    inCaseStudy: [
      "Where personalization lives in Windows, and the opportunity",
      "Five gaps in today’s experience, from a heuristic review",
      "Four design principles, from intent before automation to every state designed",
      "One model for every picture source, the restyle flow, generation states and apply controls",
      "How the system fits together, and the questions worked through with engineering",
      "Outcome and reflection",
    ],
  },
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
