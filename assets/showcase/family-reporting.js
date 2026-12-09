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
    { label: "ROLE", text: "Senior Designer. Owned the report hierarchy, empty states and template." },
    { label: "PARTNERED WITH", text: "Product and engineering, through reviews and handoff." },
    { label: "SCOPE", text: "Weekly activity emails for parents, consistent with Family on web and mobile." },
  ],
  // Quick look: a one-minute summary that points to the full case study.
  // The problem, three key decisions (moves) and the outcome; the rest
  // (approach, execution, reflection) lives in the case study.
  quickLook: {
    readTime: "1 MIN READ",
    caseStudyReadTime: "5 MIN READ",
    problem:
      "For many parents, the weekly email is the first, and sometimes only, place they see their family’s activity. But the reports were hard to read: nothing had a clear order, a blank report looked like an error and wording differed from web and mobile.",
    decisionsTitle: "Three key decisions",
    landed: [
      "Designs and template framework delivered and confirmed complete.",
      "Template fixes and new subject lines moved into development and testing; full rollout not yet confirmed.",
      "Engagement and satisfaction not yet measured.",
    ],
    inCaseStudy: [
      "The opportunity, and what stood in the way",
      "Four principles, from status before detail to a system, not emails",
      "A hierarchy parents can scan, and honest empty states",
      "Clear web safety reporting, and a reusable template",
      "How a report is built, and the questions worked through with engineering",
      "Outcome and reflection",
    ],
  },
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
