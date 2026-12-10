// Hong's Kitchen: quick project preview (draft).
// Source: assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/case-study.md,
// rewritten for recruiters. Owner-reported claims stay labelled as reported or
// projected; nothing here is a measured result.
//
// Gallery: up to 5 items. Each item is
//   { type: "image", src: "...", alt: "..." }                     an image
//   { type: "video", src: "...", poster: "...", alt: "..." }       a muted video
// Optional: fit: "contain" shows the whole picture on `background` (default: fill and crop).
// Leave out src to show a numbered grey placeholder; `label` says what belongs there.
window.portfolioShowcase = window.portfolioShowcase || {};
window.portfolioShowcase["hongs-kitchen"] = {
  slug: "hongs-kitchen",
  status: "draft",
  pageTitle: "Hong’s Kitchen — Dine-in & Takeaway",
  title: "Beyond the counter",
  year: "2024",
  area: { label: "HONG’S KITCHEN / ", value: "Dine-in & takeaway" },
  category: "Product & Service Design",
  intro:
    "A table-side ordering experience that lets diners order at their own pace, decide together as a group and follow every dish from the kitchen to the table.",
  gallery: [
    {
      type: "image",
      src: "assets/showcase/hongs-kitchen/gallery-01.avif",
      fit: "contain",
      background: "#00c1b8",
      label: "App overview",
      alt: "Hong’s Kitchen app screens: group ordering, the shared cart, the menu, nearby outlets and the dine-in or takeaway choice.",
    },
    {
      type: "image",
      src: "assets/showcase/hongs-kitchen/gallery-02.avif",
      fit: "contain",
      background: "#eaba65",
      label: "Group QR and nearby outlets",
      alt: "Sharing a QR code so companions can join a group order, next to a list of nearby Hong’s Kitchen outlets.",
    },
    {
      type: "image",
      src: "assets/showcase/hongs-kitchen/gallery-03.avif",
      fit: "contain",
      background: "#01b9b1",
      label: "Group order, dine-in choice and cart",
      alt: "A group-order menu, the choice between dine-in and takeaway, and a shared cart showing each person’s items.",
    },
    {
      type: "image",
      src: "assets/showcase/hongs-kitchen/gallery-04.jpg",
      label: "Restaurant interior",
      alt: "Inside a Hong’s Kitchen outlet: wooden tables with teal chairs, illustrated wall art and the service counter.",
    },
    // BEFORE PUBLISHING: replace this image. The CSAT board shows raw internal
    // counts, which must not appear on a public page (owner will supply a new one).
    {
      type: "image",
      src: "assets/showcase/hongs-kitchen/gallery-05.png",
      fit: "contain",
      background: "#1a1a1a",
      label: "Customer satisfaction research",
      alt: "Customer satisfaction research board grouping in-store feedback by category.",
    },
  ],
  // Overview band: a sentence-start label, a short headline that finishes it,
  // and one line of detail. "SO THAT" states the intent, not a measured result.
  facts: [
    { label: "I LED", title: "The project and design team", text: "UX Design Manager and project lead." },
    { label: "SO THAT", title: "Diners order at their own pace", text: "From the table, as one group order, with every dish tracked." },
  ],
  // Quick look: a one-minute summary that points to the full case study.
  // The problem, three key decisions (moves) and the outcome; the rest
  // (approach, execution, reflection) lives in the case study.
  quickLook: {
    readTime: "1 MIN READ",
    caseStudyReadTime: "9 MIN READ",
    problem:
      "In a busy quick-service restaurant, people ordered under pressure: long queues, one shared menu board and groups trying to agree on a single order. Once it was placed, nobody could see how it was going, and dishes arrived apart.",
    // Project glance card: role, platform, partners and reflection, taken from
    // the case study. Why it mattered = problem; approach = the decisions;
    // outcome = the stills deck plus the landed points.
    card: {
      summary: "Table-side ordering that lets diners order at their own pace, together.",
      tags: ["UX Design Manager", "Project lead", "Service design"],
      meta: [{ label: "Platform", value: "Web & mobile app" }, { label: "Year", value: "2024" }],
      partnersLabel: "Team",
      partners: ["4 designers", "4 months"],
      reflection: [
        "Service design means designing the handoff, not only the screen.",
        "The experience is credible only when what customers see and what staff do stay aligned.",
      ],
    },
    decisionsTitle: "Three key decisions",
    landed: [
      "Designed for a web app and a mobile app, covering dine-in and takeaway.",
      "Reported fewer group-ordering and service errors (qualitative).",
      "Reported as later adapted for other restaurant brands; scope per brand not yet confirmed.",
    ],
  },
  moves: [
    {
      context: "Queues and menu boards pressured every choice",
      title: "Ordering moves from the counter to the table",
      text: "Diners browse a personal menu at their own pace, on the web app or mobile app.",
    },
    {
      context: "Groups lost track of who ordered what",
      title: "A shared cart turns a group decision into one order",
      text: "One person starts a session; companions join and add their picks before it’s sent.",
    },
    {
      context: "Diners couldn’t see progress, and dishes arrived apart",
      title: "Every dish is tracked, and diners choose when it’s served",
      text: "Item-level status and pickup alerts, with service timing the kitchen can actually honour.",
    },
  ],
  fullCaseStudy: {
    href: "project.html?preview=hongs-kitchen-dine-in-takeaway",
    label: "READ THE FULL CASE STUDY",
  },
};
