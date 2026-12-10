// Domino’s Address Fix: quick project preview (draft).
// Source: assets/portfolio-migration/projects/dominos-address-fix/case-study-data.js
// and review-notes.md, rewritten for recruiters. No figures are shown: the
// location-access result is recorded as 50% in the case study and 94% in the
// review notes, so it stays out until the owner confirms it and its clearance.
//
// Gallery: the cover and three flow boards, resized for the web.
// The names, phone numbers and addresses in the images are fictional sample data.
window.portfolioShowcase = window.portfolioShowcase || {};
window.portfolioShowcase["dominos-address-fix"] = {
  slug: "dominos-address-fix",
  status: "draft",
  pageTitle: "Domino’s Address Fix",
  title: "Let’s fix the address",
  year: "2023",
  area: { label: "DOMINO’S INDIA / ", value: "Mobile ordering app" },
  category: "Product Design / UX Optimisation",
  intro:
    "Redesigning address selection in a food-ordering app, so customers stop re-entering addresses they’ve already saved and understand why location access helps.",
  gallery: [
    {
      type: "image",
      src: "assets/showcase/dominos-address-fix/gallery-01.jpg",
      fit: "contain",
      background: "#fafafa",
      label: "Saved addresses offered at the right moment",
      alt: "Two phone screens: a sheet listing saved addresses found at the customer’s location, and a prompt explaining location access.",
    },
    {
      type: "image",
      src: "assets/showcase/dominos-address-fix/gallery-02.jpg",
      label: "Flow 1: location access and adding an address",
      alt: "Four screens: a location-access prompt, the cart with Select address and Order for new location, a saved-address alert, and a map-based address form.",
    },
    {
      type: "image",
      src: "assets/showcase/dominos-address-fix/gallery-03.jpg",
      label: "Flow 2: recognising and reusing saved addresses",
      alt: "Three screens: a location-access prompt, the saved-address list, and an alert offering the addresses already saved at this location.",
    },
    {
      type: "image",
      src: "assets/showcase/dominos-address-fix/gallery-04.jpg",
      label: "Flow 3: ordering from a new location",
      alt: "Four screens: a new-location prompt, saved addresses, the cart with Set location and add address, and the new-address form.",
    },
  ],
  // Overview band: a sentence-start label, a short headline that finishes it,
  // and one line of detail. "SO THAT" states the intent, not a measured result.
  facts: [
    { label: "I LED", title: "The project and design team", text: "UX Design Manager and project lead." },
    { label: "SO THAT", title: "Saved addresses are easy to reuse", text: "Location access is explained, and a saved address nearby is one tap away." },
  ],
  // Quick look: a one-minute summary that points to the full case study.
  // The problem, three key decisions (moves) and the outcome; the rest
  // (approach, execution, reflection) lives in the case study.
  quickLook: {
    readTime: "1 MIN READ",
    caseStudyReadTime: "4 MIN READ",
    problem:
      "Customers kept re-entering addresses they had already saved. Location access was never explained, saved addresses were hard to recall and GPS sometimes pointed to the wrong place, so orders were abandoned.",
    // Project glance card: role, platform, partners and reflection, taken from
    // the case study. Why it mattered = problem; approach = the decisions;
    // outcome = the stills deck plus the landed points.
    card: {
      summary: "Address selection that explains location access and makes saved addresses easy to reuse.",
      tags: ["UX Design Manager", "Project lead", "UX optimisation"],
      meta: [{ label: "Platform", value: "Mobile app" }, { label: "Year", value: "2023" }],
      partnersLabel: "Team",
      partners: ["4 designers", "4 months"],
      reflection: [
        "Effective UX is as much about reducing uncertainty as it is about reducing steps.",
        "A simple interface problem can come from unclear communication, cognitive load and technical limits working together.",
        "Sometimes the best intervention isn’t a new feature, but helping people decide with information they already have.",
      ],
    },
    decisionsTitle: "Three key decisions",
    landed: [
      "Reported increase in customers allowing location access (exact figure being confirmed).",
      "Clearer communication and easier reuse of saved addresses.",
      "Design validation was part of the project.",
    ],
  },
  moves: [
    {
      context: "Location access felt like an unexplained request",
      title: "Location access explained in context",
      text: "A short prompt says how location helps delivery before the customer decides.",
    },
    {
      context: "Customers had to remember what they had saved",
      title: "Recognition, not recall",
      text: "Saved addresses near the customer appear as a choice, so they can reuse one in a tap.",
    },
    {
      context: "GPS could be wrong, and people do move",
      title: "Room for real changes",
      text: "Customers can pick a saved address or add a new one on a map, without relying on GPS alone.",
    },
  ],
  fullCaseStudy: {
    href: "project.html?preview=dominos-address-fix",
    label: "READ THE FULL CASE STUDY",
  },
};
