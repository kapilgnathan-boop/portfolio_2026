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
  facts: [
    { label: "ROLE", text: "UX Design Manager and project lead." },
    { label: "TEAM", text: "A four-person design team, over four months." },
    { label: "SCOPE", text: "Address selection, location access and new-address entry in the mobile ordering app." },
  ],
  glanceTitle: "AT A GLANCE",
  glance: [
    {
      title: "The challenge",
      text: "Customers kept re-entering addresses they had already saved, which led to confusion, frustration and abandoned orders.",
      bullets: [
        "Unclear information around addresses and location access.",
        "Too few cues to help customers recall saved addresses.",
        "Design and engineering bugs in the address flow.",
        "Inaccurate GPS readings pointing to the wrong place.",
      ],
    },
    {
      title: "My contribution",
      bullets: [
        "Led a four-person team over four months as project lead.",
        "Framed the problem as behaviour, interaction and technical reliability together.",
        "Brought research, data and engineering perspectives into one direction.",
      ],
    },
    {
      title: "The approach",
      bullets: [
        "Field studies, app analytics and customer feedback.",
        "Usability testing and customer-support data.",
        "Traced where customers lost clarity and why saved addresses weren’t reused.",
      ],
    },
    {
      title: "The design direction",
      bullets: [
        "Explain location access in context, before asking for it.",
        "Show relevant saved addresses as a visible choice.",
        "Keep a clear path to add a genuinely new address, with a map-based form.",
      ],
    },
    {
      title: "Execution and status",
      bullets: [
        "Built on familiar mobile patterns: bottom sheets, saved-address cards and clear primary actions.",
        "Design validation was part of the project.",
      ],
    },
    {
      title: "Outcome",
      bullets: [
        "Reported increase in customers allowing location access (exact figure being confirmed).",
        "Clearer communication and easier reuse of saved addresses.",
      ],
    },
    {
      title: "Reflection",
      bullets: [
        "Good UX reduces uncertainty as much as it reduces steps.",
        "A simple-looking interface problem often has several causes working together.",
      ],
    },
  ],
  movesTitle: "REFLECTION",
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
