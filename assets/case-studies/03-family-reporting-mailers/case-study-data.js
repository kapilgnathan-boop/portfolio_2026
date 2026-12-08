// Family activity reporting and mailer system (project 03).
// Local draft case study.
// Images: drop files into ./images/ and set an asset's `src` to
// "assets/case-studies/03-family-reporting-mailers/images/<file>".
// Wording is cleaned for a public reader: no colleague names, internal
// code names, links, telemetry, internal baselines or proposed targets.
// No result is claimed that was not measured.
window.portfolioCaseStudies = window.portfolioCaseStudies || {};
window.portfolioCaseStudies["family-reporting"] = {
  slug: "family-reporting",
  projectTitle: "Family Activity Reports",
  displayTitle: "REPORTS PARENTS CAN ACT ON",
  category: "Information Design",
  year: "2026",
  tagline: "Microsoft Family — Making weekly safety reports clear before they become overwhelming",
  summary:
    "Redesigning weekly family activity emails into a reusable system — clearer hierarchy, honest empty states and implementation-ready guidance that works across email, web and mobile.",
  status: "draft",
  publishReady: false,
  layout: "flagship",
  hero: {
    src: null,
    assetId: "hero — redesigned weekly activity report",
    alt: "Redesigned weekly family activity report email.",
    referenceOnly: true,
    width: 1800,
    height: 1000,
  },
  metadata: [
    { label: "Organisation", value: "Microsoft" },
    { label: "Product", value: "Microsoft Family" },
    { label: "Year", value: "2026" },
    { label: "Duration", value: "4 months" },
    { label: "Role", value: "Senior Designer" },
    { label: "Status", value: "Design delivered" },
    {
      label: "Services",
      value: "Information hierarchy, email template system, empty states, component specs, engineering handoff",
    },
  ],
  transformation: {
    title: "The shift at a glance",
    caption: "From one-off emails to a reporting system",
    columns: ["Before", "Direction"],
    rows: [
      ["Inconsistent, easy-to-ignore subject lines", "Clear subject and headline formats"],
      ["Dense information with no clear order", "Member, reporting period, status, then activity"],
      ["Empty reports that said nothing", "Dedicated states for “no device connected” and “connected but idle”"],
      ["Terms and links differed by surface", "Shared language and destinations across email, web and mobile"],
      ["Each email designed from scratch", "A reusable template for future scenarios"],
    ],
  },
  evidenceMatrix: {
    title: "Problems to design decisions",
    caption: "What we found, how the design responds and the value it aims for",
    columns: ["What we found", "Design response", "Intended value"],
    rows: [
      ["Parents couldn’t tell what mattered", "A fixed hierarchy: who, when, status, activity", "The key message is clear in seconds"],
      ["Empty reports looked broken", "Two explicit empty states with a next step", "Parents know why there is no data and what to do"],
      ["Wording varied between email and the app", "Shared terminology and link destinations", "One consistent story across surfaces"],
      ["New report types meant new designs", "A modular template with documented components", "Faster, consistent new scenarios"],
    ],
  },
  principles: [
    {
      title: "Status before detail",
      description: "Lead with who the report is about, the period and the overall status, then the activity.",
    },
    {
      title: "Empty is a state, not an absence",
      description: "When there is no data, explain why and offer the next step.",
    },
    {
      title: "One language everywhere",
      description: "Keep visual language and terms consistent across email, web and mobile, while respecting each platform’s limits.",
    },
    {
      title: "Build a system, not emails",
      description: "Design reusable parts so future reports stay consistent without starting over.",
    },
  ],
  features: [
    {
      title: "A hierarchy parents can scan",
      paragraphs: [
        "Every report now follows the same order: the family member, the reporting period, an overall status, then sections for each kind of activity.",
        "Subject lines and headlines were rewritten so the point of the email is clear before it is even opened.",
      ],
      assets: [
        { id: "report-hierarchy", title: "Report hierarchy", description: "Annotated weekly report layout." },
      ],
    },
    {
      title: "Honest empty states",
      paragraphs: [
        "A blank report can mean very different things. I designed two distinct states so parents understand what is going on and what to do next.",
      ],
      walkthroughTitle: "Two empty states",
      walkthrough: [
        "No device connected — explain the gap and guide the parent to connect a device",
        "Connected but idle — confirm everything is working and that there simply was no activity",
      ],
      assets: [
        { id: "empty-states", title: "Empty states", description: "No device connected and connected but idle." },
      ],
    },
    {
      title: "Clear web safety reporting",
      paragraphs: [
        "Web browsing activity was regrouped and relabelled based on feedback, so parents can understand what the safety information refers to and where to go for more.",
      ],
      assets: [
        { id: "web-safety", title: "Web safety section", description: "Grouping and labelling of browsing activity." },
      ],
    },
    {
      title: "A reusable template with clear specs",
      paragraphs: [
        "The framework is built from documented parts that can be combined for new scenarios on web and mobile.",
        "I specified colours, component references, link destinations and how device colours map across surfaces, so engineering could build without guesswork.",
      ],
      assets: [
        { id: "template-framework", title: "Template framework", description: "Modular email template and component specs." },
      ],
    },
  ],
  serviceArchitecture: {
    title: "How a report is built",
    description: "Every report is assembled from the same modules, so new scenarios stay consistent.",
    lanes: [
      { title: "Header", steps: ["Subject line", "Headline", "Family member", "Reporting period"] },
      { title: "Status", steps: ["Overall status", "Key insight"] },
      { title: "Activity", steps: ["Activity by category", "Web safety"] },
      { title: "Follow-through", steps: ["Next action", "Links into web and mobile", "Empty-state guidance"] },
    ],
    caption: "A simplified view of the report template, recreated for this case study.",
  },
  tradeoffs: {
    title: "Questions worked through with engineering",
    caption: "Open questions and how the design handled them",
    columns: ["Open question", "Design consideration"],
    rows: [
      ["Email can’t do what the app can", "Keep the email focused and link into richer views on web and mobile"],
      ["How do we measure engagement?", "Flag measurement limits early instead of relying on unreliable open tracking"],
      ["Which colours and components apply?", "Document exact values and map them to the component library"],
      ["Where should each link go?", "Define destinations for every section across surfaces"],
    ],
  },
  chartData: {
    metrics: [
      {
        label: "Design delivered",
        statusLabel: "QUALITATIVE · CONFIRMED",
        detail: "The mailer designs and template framework were delivered and confirmed complete.",
      },
      {
        label: "Fixes in progress",
        statusLabel: "QUALITATIVE · IN PROGRESS",
        detail: "Template fixes and updated subject lines moved into development and testing.",
      },
      {
        label: "Ready for engineering",
        statusLabel: "QUALITATIVE",
        detail: "Colours, components, links and device-colour rules were documented for handoff.",
      },
      {
        label: "Engagement and satisfaction",
        statusLabel: "NOT YET MEASURED",
        detail: "Delivery, click-through and satisfaction will be added once data can be shared.",
      },
    ],
  },
  outcomesTitle: "Impact so far",
  deepDives: [
    {
      id: "explorations",
      title: "Explorations and directions considered",
      description:
        "Subject-line and headline formats, status banners, where to place insights, ways to show activity by category, and different ways to group web safety information were explored before the final framework.",
      assets: [
        { id: "explorations", title: "Explorations", description: "Headline, banner and graph alternatives." },
      ],
    },
    {
      id: "research-signals",
      title: "Research signals used",
      description:
        "Requirements drew on stakeholder reviews and existing customer feedback. I also pushed for evidence behind hierarchy decisions instead of presenting visual choices as research. Formal usability testing is a next step.",
    },
  ],
  sections: [
    {
      id: "opportunity",
      number: "01",
      title: "The opportunity",
      paragraphs: [
        "Every week, parents receive an email summarising their family’s activity. It is often the first — and sometimes only — place they see what is happening.",
        "But the reports had grown inconsistent: weak subject lines, dense information and empty states that left parents guessing.",
        "As Senior Designer, I redesigned the report hierarchy and empty states, and built a reusable template framework ready for engineering.",
        "How might we make weekly reports clear enough that parents can understand them at a glance — and act on them?",
      ],
      assets: [
        { id: "context-map", title: "Where reports appear", description: "Email, web and mobile touchpoints." },
      ],
      transformation: true,
    },
    {
      id: "problem",
      number: "02",
      title: "What stood in the way",
      paragraphs: ["Reviews of the existing reports surfaced five problems."],
      findingsTitle: "Five problems to solve",
      findings: [
        ["Weak subject lines", "Inconsistent subjects made reports easy to ignore."],
        ["No clear hierarchy", "Member, period, status and activity competed for attention."],
        ["Ambiguous empty states", "A blank report could mean no device, no activity or an error."],
        ["Mixed language", "Terms and links differed between email, web and mobile."],
        ["No measurement baseline", "There was no established way to know whether reports were working."],
      ],
      assets: [
        { id: "current-state", title: "Current state", description: "Before and after comparison." },
      ],
      deepDiveIds: ["research-signals"],
    },
    {
      id: "strategy",
      number: "03",
      title: "From problems to principles",
      paragraphs: [
        "Rather than fixing emails one by one, I treated reporting as a system with a shared language across every surface.",
      ],
      evidenceMatrix: true,
      principles: true,
      deepDiveIds: ["explorations"],
    },
    {
      id: "solution",
      number: "04",
      title: "Designing the system",
      paragraphs: ["Four connected decisions turn the strategy into reports parents can use."],
      features: true,
      architecture: true,
    },
    {
      id: "execution",
      number: "05",
      title: "From design to delivery",
      paragraphs: [
        "I presented the design, answered engineering’s handoff questions and followed through on every open item: web safety wording, colour values, component library links, link destinations and device colours.",
        "The mailer designs and template framework were delivered as complete, with fixes and updated subject lines moving into development and testing. Full rollout status is not yet confirmed.",
      ],
      assets: [
        { id: "handoff", title: "Handoff specs", description: "Annotated component and link specifications." },
      ],
      tradeoffs: true,
    },
    {
      id: "outcome",
      number: "06",
      title: "Outcome and reflection",
      paragraphs: [
        "The project turned one-off emails into a reporting system engineering could build and extend. Engagement results are not yet available, so the impact below stays qualitative.",
        "What I learned: a target is not an outcome. Email design has to account for what can actually be measured. And empty states are a core part of the experience, not filler.",
      ],
      outcomes: true,
    },
  ],
};
