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
  facts: [
    { label: "ROLE", text: "Senior Designer, shaping the information architecture, design framework and visual direction." },
    { label: "TEAM", text: "Worked closely with product and engineering leaders through workshops and design reviews." },
    { label: "SCOPE", text: "The family dashboard, setup, reporting and safety controls across mobile, web and Windows." },
  ],
  glanceTitle: "AT A GLANCE",
  glance: [
    {
      title: "The challenge",
      text: "Microsoft Family had grown across mobile, web and Windows. Over time, what parents needed became hard to find and controls ended up in different places.",
      bullets: [
        "The home screen didn’t show what parents needed or what to do next.",
        "Safety controls were spread across apps and surfaces.",
        "Setup and connecting devices felt heavy.",
        "Engineering needed decisions while the vision was still evolving.",
      ],
    },
    {
      title: "My contribution",
      bullets: [
        "Shaped the information architecture and design framework.",
        "Set the migration approach, components and visual direction.",
        "Wrote a phased design plan and ran workshops and reviews.",
        "Built the prototypes that kept product and engineering aligned.",
      ],
    },
    {
      title: "The approach",
      bullets: [
        "Built on earlier Family research and jobs-to-be-done.",
        "Mapped current flows and reviewed leading family-safety products.",
        "Turned four problems into principles and design decisions.",
      ],
    },
    {
      title: "The design direction",
      bullets: [
        "A dashboard that leads with each family member, their status and the next action.",
        "One structure for reporting, screen time, apps, web safety and approvals.",
        "Simpler setup and device connection.",
        "A web system made for the browser, not a stretched copy of mobile.",
      ],
    },
    {
      title: "Execution and status",
      bullets: [
        "Proposed and prototyped; engineering built an early version of the web structure to validate the design.",
        "Release status not yet confirmed.",
      ],
    },
    {
      title: "Outcome",
      bullets: [
        "Leadership welcomed the phased plan and used it to check coverage of existing features (qualitative).",
        "The web prototype became the shared reference for product and engineering reviews.",
        "Usage results not yet measured.",
      ],
    },
    {
      title: "Reflection",
      bullets: [
        "Define the product clearly before committing to a visual hierarchy.",
        "Feature parity is not layout parity.",
      ],
    },
  ],
  movesTitle: "REFLECTION",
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
