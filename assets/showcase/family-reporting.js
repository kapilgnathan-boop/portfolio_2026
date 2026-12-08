// Family Activity Reports: quick project preview (draft).
// Source: assets/case-studies/03-family-reporting-mailers/case-study-data.js,
// rewritten for recruiters. No colleague names, internal code names, links,
// telemetry, internal baselines or targets. Impact stays qualitative; nothing
// here is a measured result.
//
// Gallery: the five numbered images from assets/Project Images/Family mail
// (001_DEMO, then 02 to 05), converted to JPEG. 001 is a still marked
// "video restricted"; there is no video file. The unnumbered PNGs in that folder
// repeat 02 to 05 and are not used.
window.portfolioShowcase = window.portfolioShowcase || {};
window.portfolioShowcase["family-reporting"] = {
  slug: "family-reporting",
  status: "draft",
  pageTitle: "Family Activity Reports",
  title: "Reports parents can act on",
  year: "2026",
  area: { label: "MICROSOFT FAMILY / ", value: "Weekly activity emails" },
  category: "Information Design",
  intro:
    "Redesigning the weekly family activity email into a reusable system, with a clear order, honest empty states and specs engineering could build from.",
  gallery: [
    {
      type: "image",
      src: "assets/showcase/family-reporting/gallery-01.jpg",
      fit: "contain",
      background: "#c9c7c4",
      label: "Demo: reports parents can act on (video restricted)",
      alt: "A cover card for the demo video, marked video restricted, over an illustrated envelope.",
    },
    {
      type: "image",
      src: "assets/showcase/family-reporting/gallery-02.jpg",
      fit: "contain",
      background: "#fdfbf7",
      label: "Before: inconsistent email templates",
      alt: "Six existing Family emails compared, with notes on mismatched banners, buttons, layout and footers.",
    },
    {
      type: "image",
      src: "assets/showcase/family-reporting/gallery-03.jpg",
      fit: "contain",
      background: "#fdfbf7",
      label: "Project goals: one design language for every mailer",
      alt: "Goals for the redesign: a refreshed visual language, fixes to broken layouts, and one style across Family emails, with illustrations.",
    },
    {
      type: "image",
      src: "assets/showcase/family-reporting/gallery-04.jpg",
      fit: "contain",
      background: "#fdfbf7",
      label: "New email templates",
      alt: "Redesigned Family emails: welcome, invitation, permission request and activity notice, on desktop and mobile.",
    },
    {
      type: "image",
      src: "assets/showcase/family-reporting/gallery-05.jpg",
      fit: "contain",
      background: "#fdfbf7",
      label: "The new member weekly report",
      alt: "The redesigned weekly report: no-activity message, screen time chart, apps and games, recent searches, websites and spending.",
    },
  ],
  facts: [
    { label: "ROLE", text: "Senior Designer, owning the report hierarchy, empty states and template framework." },
    { label: "TEAM", text: "Worked with product and engineering through reviews and handoff, over four months in 2026." },
    { label: "SCOPE", text: "Weekly activity emails for parents, kept consistent with Family on web and mobile." },
  ],
  glanceTitle: "AT A GLANCE",
  glance: [
    {
      title: "The challenge",
      text: "For many parents, the weekly email is the first, and sometimes only, place they see their family’s activity. Over time the reports had become hard to read.",
      bullets: [
        "Inconsistent subject lines made reports easy to ignore.",
        "Information competed for attention with no clear order.",
        "A blank report could mean no device, no activity or an error.",
        "Wording and links differed between email, web and mobile.",
      ],
    },
    {
      title: "My contribution",
      bullets: [
        "Redesigned the report hierarchy and subject lines.",
        "Designed the empty states.",
        "Built a reusable template framework with component specs.",
        "Followed handoff through every open engineering question.",
      ],
    },
    {
      title: "The approach",
      bullets: [
        "Reviewed the existing reports and customer feedback.",
        "Pushed for evidence behind hierarchy decisions, not visual taste.",
        "Treated reporting as one system instead of fixing emails one by one.",
      ],
    },
    {
      title: "The design direction",
      bullets: [
        "A fixed order: the family member, the period, an overall status, then activity.",
        "Clear subject lines and headlines.",
        "Two empty states that explain what happened and what to do next.",
        "Shared terms and link destinations across email, web and mobile.",
      ],
    },
    {
      title: "Execution and status",
      bullets: [
        "Designs and template framework delivered and confirmed complete.",
        "Template fixes and updated subject lines moved into development and testing; full rollout not yet confirmed.",
      ],
    },
    {
      title: "Outcome",
      bullets: [
        "Turned one-off emails into a system engineering could build and extend (qualitative).",
        "Colours, components, links and device colours documented for handoff.",
        "Engagement and satisfaction not yet measured.",
      ],
    },
    {
      title: "Reflection",
      bullets: [
        "A target is not an outcome; design for what can actually be measured.",
        "Empty states are a core part of the experience, not filler.",
      ],
    },
  ],
  movesTitle: "REFLECTION",
  moves: [
    {
      context: "Parents couldn’t tell what mattered",
      title: "Status first, then detail",
      text: "Every report leads with who it is about, the period and the overall status, so the point is clear in seconds.",
    },
    {
      context: "Empty reports looked broken",
      title: "An empty report explains itself",
      text: "No device connected, or connected with no activity: each says what is going on and what to do next.",
    },
    {
      context: "Every new report was designed from scratch",
      title: "A template, not one-off emails",
      text: "Documented modules and specs let new report types stay consistent without starting over.",
    },
  ],
  fullCaseStudy: {
    href: "project.html?preview=family-reporting",
    label: "READ THE FULL CASE STUDY",
  },
};
