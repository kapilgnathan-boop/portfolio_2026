window.portfolioCaseStudies = window.portfolioCaseStudies || {};
window.portfolioCaseStudies["hongs-kitchen-dine-in-takeaway"] = {
  slug: "hongs-kitchen-dine-in-takeaway",
  projectTitle: "Hong’s Kitchen — Dine-in & Takeaway",
  displayTitle: "BEYOND THE COUNTER",
  category: "Product & Service Design",
  year: "2024",
  tagline: "Hong’s Kitchen — Reinventing dine-in & takeaway",
  summary: "Transforming traditional restaurant ordering into a connected, collaborative and personalised dining experience — from the first menu interaction to the last dish served.",
  status: "draft",
  publishReady: false,
  layout: "flagship",
  hero: {
    src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/Main cover.png",
    assetId: "hero-final",
    alt: "Hong’s Kitchen restaurant ordering experience and final mobile UI.",
    referenceOnly: true,
    width: 1800,
    height: 878,
  },
  metadata: [
    { label: "Client", value: "Hong’s Kitchen" },
    { label: "Organisation", value: "Jubilant FoodWorks" },
    { label: "Year", value: "2024" },
    { label: "Duration", value: "4 months" },
    { label: "Role", value: "UX Design Manager & Project Lead" },
    { label: "Team", value: "4 members" },
    { label: "Platform", value: "PWA & mobile app" },
    { label: "Research scope", value: "5 outlets · 20+ staff · 30+ customers" },
  ],
  chartData: {
    version: 2,
    draftOnly: true,
    researchScope: {
      outlets: 5,
      staffMinimumDisplay: "20+",
      customersMinimumDisplay: "30+",
      surveyBase: null,
    },
    metrics: [
      {
        id: "conversion",
        display: "+200%",
        qualifier: "Projected",
        label: "Takeaway walk-in to dine-in conversion",
        classification: "projection",
        baseline: null,
        target: null,
        assumptions: null,
        publishVerified: false,
        statusLabel: "PROJECTED · NOT MEASURED",
        detail: "Projected change, not achieved conversion. Baseline, target, assumptions and time horizon are not verified.",
      },
      {
        id: "nps",
        display: "+70%",
        qualifier: "Reported",
        label: "Reported NPS change",
        classification: "reported-unverified",
        unit: null,
        baseline: null,
        after: null,
        n: null,
        publishVerified: false,
        statusLabel: "OWNER-REPORTED · DEFINITION PENDING",
        detail: "The reported change has no verified unit, baseline, cohort, sample or period; it is not an NPS score.",
      },
      {
        id: "errors",
        label: "Group-ordering and service errors",
        classification: "reported-qualitative",
        value: null,
        publishVerified: false,
        statusLabel: "OWNER-REPORTED · QUALITATIVE",
        detail: "Fewer errors are reported, but no magnitude, rate or validation method is supplied.",
      },
      {
        id: "adaptation",
        label: "Cross-brand adaptation",
        classification: "reported-milestone",
        brands: ["Domino’s", "Dunkin’s", "Popeyes"],
        rolloutStatus: null,
        publishVerified: false,
        statusLabel: "OWNER-REPORTED · ROLLOUT UNVERIFIED",
        detail: "Feature scope and rollout status for each brand are not verified.",
      },
    ],
    survey: [
      { question: null, cohort: null, n: null, responses: [], source: null },
      { question: null, cohort: null, n: null, responses: [], source: null },
      { question: null, cohort: null, n: null, responses: [], source: null },
    ],
    csat: {
      definition: null,
      scale: null,
      n: null,
      score: null,
      themes: [],
    },
  },
  transformation: {
    title: "The transformation at a glance",
    caption: "Existing and redesigned experience",
    rows: [
      ["Queue and decide under pressure", "Order from the table using PWA/app"],
      ["Scan a shared digital menu board", "Browse a personal digital menu at your own pace"],
      ["Coordinate individual choices verbally", "Create or join a group and build a shared cart"],
      ["Unclear progress and missed dishes", "Track individual items and receive timely pickup notifications"],
      ["Staggered service in larger orders", "Customise items and schedule item-level service"],
    ],
  },
  evidenceMatrix: {
    title: "Evidence to design decisions",
    caption: "Research observations, design responses and intended value",
    rows: [
      ["Queue pressure and confusing menu boards", "Table-side ordering through PWA/app", "More time and clarity to decide"],
      ["Group choices, missed orders and shared dishes", "Create, invite and join companions in a shared cart", "Common view of the order and fewer coordination errors"],
      ["Unclear progress and delays", "Live item-level tracking and pickup notifications", "Greater confidence in fulfilment"],
      ["Staggered delivery of bulk orders", "Customisation and item-level service scheduling", "Greater control over the dining sequence"],
    ],
  },
  principles: [
    {
      title: "Choice without pressure",
      description: "Give customers control over the time and context of menu discovery.",
    },
    {
      title: "Collaboration without confusion",
      description: "Create a shared understanding of what the group is ordering.",
    },
    {
      title: "Visibility without guesswork",
      description: "Make progress understandable at the item level.",
    },
    {
      title: "Flexibility with operational guardrails",
      description: "Enable meaningful service preferences without promising a timing outcome the kitchen cannot deliver.",
    },
  ],
  features: [
    {
      title: "Bring ordering to the table",
      paragraphs: [
        "The design moves menu exploration and ordering into a personal PWA or app context instead of relying on a time-pressured shared display and counter queue.",
        "It responds to ambiguity at the point of choice, rather than simply adding another digital channel.",
      ],
      assets: [
        {
          id: "table-ordering",
          title: "Table ordering",
          description: "Choosing dine-in, finding a nearby Hong’s and ordering from your own phone at the table.",
          screens: [
            { src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/table-01.webp", width: 360, height: 800, caption: "At the restaurant, the app asks whether you’re dining in or taking away.", motion: { type: "sheet", base: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/table-04.webp", sheet: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/sheet-dinein.webp", tap: [50, 86.8] } },
            { src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/table-02.webp", width: 360, height: 800, caption: "Nearby restaurants show distance, offers and whether they’re open." },
            { src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/table-03.webp", width: 360, height: 800, caption: "Each restaurant shows photos, offerings such as group dine-in, and reviews.", motion: { type: "scroll", src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/table-03-full.webp", height: 1209 } },
            { src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/table-04.webp", width: 360, height: 800, caption: "The dine-in home puts the menu on your phone, with an invite to order together." },
          ],
        },
      ],
    },
    {
      title: "Make group ordering genuinely collaborative",
      paragraphs: [
        "The group-ordering design supports creating a dining session, inviting companions or joining an existing group. Participants contribute choices to a shared cart, making it easier to coordinate individual preferences and dishes intended for sharing.",
        "The central design challenge is balancing individual autonomy with a coherent collective order.",
      ],
      assets: [
        {
          id: "group-ordering",
          title: "Group ordering",
          description: "Two sides of one group order: the host who starts it and a companion who joins.",
          sets: [
            {
              label: "The host starts",
              screens: [
                { src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/host-01.webp", width: 360, height: 800, caption: "The host starts a group: invite companions, order into one cart, then dine together.", motion: { type: "sheet", base: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/table-04.webp", sheet: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/sheet-lets-order.webp", tap: [50, 88.3] } },
                { src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/host-02.webp", width: 360, height: 800, caption: "Companions at the table scan a QR code to join." },
                { src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/host-03.webp", width: 360, height: 800, caption: "The group menu: everyone adds dishes to one shared cart." },
                { src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/host-04.webp", width: 360, height: 800, caption: "The host can end group ordering once the order is placed.", motion: { type: "sheet", base: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/host-03.webp", sheet: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/sheet-end.webp", tap: [50, 88.3] } },
              ],
            },
            {
              label: "A companion joins",
              screens: [
                { src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/join-01.webp", width: 360, height: 800, caption: "A companion can also join from a link shared in chat." },
                { src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/join-02.webp", width: 360, height: 800, caption: "Joining is a clear choice: accept or decline the invite.", motion: { type: "sheet", base: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/table-04.webp", sheet: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/sheet-accept.webp", tap: [50, 88.6] } },
                { src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/join-03.webp", width: 360, height: 800, caption: "Once joined, the menu shows what the group has added." },
                { src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/join-04.webp", width: 360, height: 800, caption: "Each person edits their own items; only the host applies offers and checks out.", motion: { type: "scroll", src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/join-04-full.webp", height: 908, duration: 7000 } },
              ],
            },
          ],
        },
      ],
    },
    {
      title: "Move from order-level to item-level visibility",
      paragraphs: [
        "A bulk order is not one uniform event: its dishes may be prepared and served at different times. Item-level status is designed to make the progress of individual dishes easier to understand.",
        "Timely pickup notifications support the takeaway journey. The design responds to uncertainty and delays without assuming every item can be ready simultaneously.",
      ],
      assets: [],
    },
    {
      title: "Give diners control over the experience",
      paragraphs: [
        "The concept pairs customisation with item-level service scheduling so customers can express preferences about what they order and how it is served.",
        "For groups, this supports a more intentional dining experience while keeping service preferences grounded in what restaurant operations can support.",
      ],
      assets: [
        {
          id: "diner-control",
          title: "Diner control",
          description: "Choosing portions, adding sides and deciding how the order is served.",
          screens: [
            { src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/control-01.webp", width: 360, height: 800, caption: "Choose a portion size before adding a dish.", motion: { type: "sheet", base: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/base-listing.webp", sheet: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/sheet-portion.webp", tap: [50, 95] } },
            { src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/control-02.webp", width: 360, height: 800, caption: "Add a side or a drink to go with it." },
            { src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/control-03.webp", width: 360, height: 800, caption: "In the cart, choose self service or service at the table.", motion: { type: "scroll", src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/screens/control-03-full.webp", height: 1239 } },
          ],
        },
      ],
    },
  ],
  serviceArchitecture: {
    title: "A shared service architecture",
    description: "Dine-in and takeaway share menu discovery, selection, order review and submission. Dine-in adds collaborative choices and service scheduling; takeaway adds pickup communication. Item-level status connects the customer-facing experience to fulfilment.",
    caption: "Conceptual service architecture; not a confirmed backend, POS or kitchen-system map.",
    lanes: [
      {
        title: "Customer experience",
        steps: ["Discover menu", "Choose dine-in or takeaway", "Build and submit an order", "Track items or pickup"],
      },
      {
        title: "Restaurant service",
        steps: ["Review incoming order", "Prepare items", "Update service progress", "Serve or hand off"],
      },
    ],
  },
  tradeoffs: {
    title: "Operational trade-offs",
    caption: "Design-review questions and considerations",
    rows: [
      ["A participant changes the shared cart", "Preserve a clear order state and avoid silent overwrites or accidental duplicates."],
      ["The restaurant cannot meet a scheduled service preference", "Communicate availability and changes without guaranteeing an infeasible time."],
      ["A dish is unavailable or delayed", "Keep item status accurate and provide a clear recovery path."],
      ["A customer cannot or does not want to use a phone", "Preserve a staff-assisted or counter alternative."],
      ["Multiple channels compete for kitchen capacity", "Evaluate staff workload, kitchen throughput and handoff reliability before rollout commitments."],
    ],
  },
  deepDives: [
    {
      id: "original-journey",
      title: "Open original journey and pain-point artefacts",
      description: "The original journey map and supporting research artefacts.",
      assets: [
        {
          id: "research-artefacts",
          title: "Research artefacts",
          // One slideshow: add a slide per image ({ src, title, caption, fit }); slides without src show an empty frame.
          slides: [
            {
              src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/problem-background.webp",
              fit: "contain",
              title: "Problem background",
              alt: "Problem outline: most store walk-ins are dine-in customers facing service gaps, and the rest are takeaway customers the ordering system does not support well.",
              caption: "Who walks into the store, and where the current ordering system lets dine-in and takeaway customers down.",
            },
            {
              src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/Priya & Aman — Customer journey.png",
              fit: "contain",
              title: "Original journey map",
              alt: "Original journey map",
              caption: "Full journey map with readable stage labels.",
            },
            {
              src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/pain-points.webp",
              fit: "contain",
              title: "Customer pain points",
              alt: "Six customer pain points: no dine-in offers, not knowing what others in a group ordered, menu only on a digital board, unclear food information, repeated queuing for bulk orders, and no digital store details.",
              caption: "Six pain points, from group ordering and menu information to queuing and store details.",
            },
            {
              src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/key-themes.webp",
              fit: "contain",
              title: "Major themes",
              alt: "Four themes from interviews and surveys: a need gap in existing solutions, group ordering behaviour, confusion that leads to frustration, and bill-splitting awkwardness.",
              caption: "Four themes from interviews and surveys: the coordination burden, group behaviour, decision confusion and bill splitting.",
            },
          ],
        },
      ],
    },
    {
      id: "evidence",
      title: "Open CSAT and competitive analysis artefacts",
      description: "The customer-feedback data and competitor scan that shaped where to focus.",
      assets: [
        {
          id: "csat-analysis",
          title: "CSAT analysis",
          description: "Six months of customer feedback by category; late orders, product quality and wrong orders stood out.",
          src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/csat-data.webp",
          alt: "CSAT data board: customer feedback counts by category and sub-category over six months, with late orders, product quality and wrong orders delivered highlighted.",
          width: 2400,
          height: 1350,
        },
        {
          id: "competitive-analysis",
          title: "Competitive analysis",
          description: "How table-scan ordering and existing group-ordering apps handle ordering together.",
          src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/competitive-analysis.webp",
          alt: "Competitive analysis board comparing an on-table QR ordering model with the group-ordering flows of two food-delivery apps, shown as a row of app screenshots.",
          width: 2400,
          height: 1350,
        },
      ],
    },
    {
      id: "iteration",
      title: "Open design iterations",
      description: "Wireframe iterations, with notes on what changed between them, and the final branded UI.",
      assets: [
        {
          id: "iterations-locked",
          title: "Wireframes and final UI",
          locked: {
            message: "This deeper cut is shared on request.",
            items: ["Wireframe iterations", "Final branded UI"],
            prompt: "Recruiter or hiring manager? Ask and I’ll share them.",
            subject: "Hong’s Kitchen — design iterations",
            logo: "assets/brands/hongs-kitchen-clr.png",
            dialogTitle: "Hong’s Kitchen — design iterations",
            dialogText: "The wireframe iterations and final branded UI aren’t public yet. Enter the password to view them here.",
            // Shown in place of the card after the password; add src/width/height when the images arrive.
            content: [
              {
                id: "wireframe-iterations",
                title: "Wireframe iterations",
                description: "Wireframe iterations, with notes on what changed between them.",
              },
              {
                id: "final-branded-ui",
                title: "Final branded UI",
                description: "The final branded UI across the key flows.",
              },
            ],
          },
        },
      ],
    },
  ],
  sections: [
    {
      id: "opportunity",
      number: "01",
      title: "The opportunity",
      paragraphs: [
        "At a busy quick-service restaurant, customers make decisions under time pressure. They navigate queues, scan digital menu boards, coordinate preferences with companions and depend on the restaurant to deliver the right dishes at the right time. Those challenges become more pronounced with larger groups and bulk orders.",
        "The brief was to reinvent dine-in and takeaway by identifying service-design problems and integrating technology into the restaurant experience. Rather than simply making a digital menu, the aim was a more interactive, inclusive and flexible environment that supports how people dine.",
        "As UX Design Manager and Project Lead, I drove planning, strategy and implementation, assigned work and guided a four-member team through a four-month project in 2024. The project covered dine-in, takeaway and group ordering across a PWA and mobile app.",
        "How might we help customers order at their own pace, collaborate with companions and receive food with greater clarity and control — while respecting restaurant operations?",
      ],
      assets: [
        {
          id: "restaurant-context",
          title: "Restaurant context",
          description: "Hong’s Kitchen, Sector 113 - Gurugram",
          src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/hong-s-kitchen-gurgaon.png",
          width: 1000,
          height: 563,
        },
      ],
      transformation: true,
    },
    {
      id: "research",
      number: "02",
      title: "Inside the restaurant",
      paragraphs: [
        "The team studied five franchise outlets, engaging more than 20 staff members and 30 customers. This brought together customer and restaurant perspectives to understand the ordering journey from both sides of the counter.",
      ],
      findingsTitle: "Four moments that shaped the brief",
      findings: [
        ["Decision pressure at the store", "Ambiguous choices and digital menu boards were difficult to navigate for bulk orders during rush hours, with long lines adding pressure."],
        ["Group coordination", "Larger parties struggled to coordinate individual preferences and shared dishes; confusion and missed orders could undermine the experience."],
        ["Uncertainty during fulfilment", "Inconsistent service and ambiguity about order progress made it harder for customers to know what to expect."],
        ["Staggered meal delivery", "Delays in bulk orders meant dishes could arrive at different times, disrupting the shared dining experience."],
      ],
      assets: [
        {
          id: "field-research-01",
          title: "Field research",
          description: "Original primary-research board with cleared photographs and evidence captions.",
          slides: [
            {
              src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/Original primary-research board with cleared photographs and evidence captions./IMG_4932.JPG",
              title: "Decision pressure at the store",
              caption: "Ambiguous choices and digital menu boards were difficult to navigate for bulk orders during rush hours, with long lines adding pressure.",
            },
            {
              src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/Original primary-research board with cleared photographs and evidence captions./Screenshot 2024-09-12 at 8.45.42 PM 1.png",
              title: "Ambiguity in making order choice!",
              caption: "“I wish someone could help me with what to order” captures uncertainty about ingredients, portion sizes and previous selections.",
            },
            {
              src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/Original primary-research board with cleared photographs and evidence captions./img .png",
              title: "Digital menu boards are tricky",
              caption: "Deciding what to order from the counter’s digital menu can be tricky. It’s easy to lose track of shortlisted items and previous selections. In a long line, the pressure increases, especially when placing bulk orders in a rush.",
            },
            {
              src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/Original primary-research board with cleared photographs and evidence captions./WhatsApp Image 2024-06-07 at 3.15 1.png",
              title: "Ordering confusion",
              caption: "Miscommunication around who ordered what, mistakes in individual orders, or difficulties in selecting shared dishes, confusion, missed orders, in larger groups.",
            },
            {
              src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/Original primary-research board with cleared photographs and evidence captions./IMG_4933.JPG",
              title: "Group coordination",
              caption: "Larger parties struggled to coordinate individual preferences and shared dishes, making the experience harder to follow.",
            },
            {
              src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/Original primary-research board with cleared photographs and evidence captions./WhatsApp Image 2024-06-07 at 3.15.19 PM (1) 1.png",
              title: "Inconsistent service",
              caption: "“I ended up picking up someone else’s order” highlights the lack of real-time order tracking and service assistance. Dish errors, confusion around self-pickup & delays in bulk food preparation result in staggered meal delivery.",
            },
          ],
        },
        {
          id: "journey-summary",
          title: "Journey summary",
          description: "Rebuilt qualitative journey using verified stages and evidence.",
          slides: [
            {
              src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/ Rebuilt qualitative journey using verified stages and evidence./e9a92bf2-1210-46f4-90fc-a000d4c95454 1.png",
              alt: "A diner and Hong’s Kitchen staff member reviewing an order together at a table.",
              title: "Inconsistent Offers Across Channels",
              caption: "App-exclusive offers are unavailable for dine-in orders placed through the store POS, creating a disconnected customer experience.",
            },
            {
              src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/ Rebuilt qualitative journey using verified stages and evidence./Screenshot 2026-12-04 at 3.38.44 AM 1.png",
              alt: "A Hong’s Kitchen team member pointing something out to a colleague in the kitchen.",
              title: "Group Ordering & Coordination Challenges",
              caption: "Lack of visibility into individual food choices makes coordinating group orders difficult and confusing.",
            },
            {
              src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/ Rebuilt qualitative journey using verified stages and evidence./Screenshot 2026-12-04 at 3.42.38 AM 1.png",
              alt: "Two diners consulting a phone and tablet at a restaurant table.",
              title: "Limited Menu Accessibility",
              caption: "Dependence on digital menu boards restricts customers’ ability to conveniently browse and explore the updated menu.",
            },
            {
              src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/ Rebuilt qualitative journey using verified stages and evidence./IMG_5018.JPG",
              alt: "A service monitor and supplies in the Hong’s Kitchen back-of-house area.",
              title: "Information Gaps & Limited Assistance",
              caption: "Insufficient information about dishes, ingredients and limited on-ground assistance hinder informed ordering decisions.",
            },
            {
              src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/ Rebuilt qualitative journey using verified stages and evidence./IMG_5042.JPG",
              alt: "Hong’s Kitchen team gathered below the restaurant’s menu boards.",
              title: "Inefficient Ordering & Payment Process",
              caption: "Repeated queuing for bulk and additional orders creates operational friction and disrupts the dine-in experience.",
            },
            {
              src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/ Rebuilt qualitative journey using verified stages and evidence./WhatsApp Image 2024-06-10 at 2.15.42 PM 1.png",
              alt: "A diner using a tablet at Hong’s Kitchen with the service counter in view.",
              title: "Poor Store Discoverability",
              caption: "The absence of digital store discovery and outlet-specific information makes accessing essential store details difficult.",
            },
          ],
        },
      ],
      deepDiveIds: ["original-journey"],
    },
    {
      id: "strategy",
      number: "03",
      title: "From research to opportunity",
      paragraphs: [
        "The problem was not just ordering. It was coordination. The research pointed to an opportunity to distribute decision-making across customers, bring their choices together and make order progress visible.",
        "The experience needs to support a customer ordering alone, a group sharing dishes and a takeaway customer seeking a predictable pickup.",
      ],
      evidenceMatrix: true,
      principles: true,
      assets: [
        {
          id: "solution-principles",
          title: "Design approach",
          description: "Double diamond: discover and define the problem, then develop and deliver the solution.",
          src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/design-approach.png",
          alt: "Double diamond diagram of the design approach. Discover (what is?) and Define (what if?) diverge from the initial insight and converge on a plan; Develop (what wows?) and Deliver (what works) diverge again and converge on the ship.",
          width: 2034,
          height: 1194,
        },
      ],
      deepDiveIds: ["evidence"],
    },
    {
      id: "solutions",
      number: "04",
      title: "Designing the experience",
      paragraphs: [
        "Four connected innovations bring the strategy into the dine-in and takeaway experience.",
      ],
      features: true,
      architecture: true,
      deepDiveIds: ["iteration"],
      assets: [
        {
          id: "service-blueprint",
          title: "Service blueprint",
          description: "Conceptual service blueprint: where each feature changes the visit, and where the customer hands off to the restaurant.",
          src: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/service-blueprint.svg?v=4",
          diagram: true,
          width: 1404,
          height: 1033,
        },
      ],
    },
    {
      id: "tradeoffs",
      number: "05",
      title: "Designing for the real world",
      paragraphs: [
        "Service design means designing the handoff, not only the screen. The experience is credible only when the information shown to customers and the actions taken by staff remain aligned.",
        "These considerations describe the operational questions the concept must account for; they are not claims about historical engineering decisions.",
      ],
      tradeoffs: true,
      closingAssets: [
        {
          id: "app-film",
          title: "App walkthrough",
          description: "App walkthrough: browsing the menu and ordering in the Hong’s Kitchen app.",
          tag: "WALKTHROUGH",
          video: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/app-film.mp4?v=1",
          poster: "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/assets/app-film-poster.jpg?v=1",
          videoLabel: "App walkthrough: browsing the menu and ordering in the Hong’s Kitchen app.",
          width: 1280,
          height: 720,
        },
      ],
    },
    {
      id: "impact",
      number: "06",
      title: "Impact and scale",
      paragraphs: [
        "The project includes a mix of projected, owner-reported and unverified outcomes. Each is labelled by evidence type; none is presented here as a verified measurement.",
      ],
      outcomes: true,
    },
  ],
};
