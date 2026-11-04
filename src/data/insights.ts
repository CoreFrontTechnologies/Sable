export interface InsightArticle {
  slug: string;
  title: string;
  subtitle: string;
  readTime: string;
  category: string;
  publishNote: string;
  coreMessage: string;
  intro: string;
  sections: {
    heading: string;
    paragraphs: string[];
    callout?: string;
  }[];
}

export const articlesData: InsightArticle[] = [
  {
    slug: "approve-the-message-before-you-design-the-templates",
    title: "Approve the message before you design the templates",
    subtitle: "A template set multiplies whatever language you give it, including a language the team has not agreed.",
    readTime: "6 min read",
    category: "Brand & Systems",
    publishNote: "Editorial note on brand governance and creative process",
    coreMessage: "A template set multiplies whatever language you give it, including a language the team has not agreed.",
    intro: "When companies feel their marketing is messy, the intuitive response is to commission new templates. Designers are hired to build slide decks, social graphics, and marketing layouts. Yet three weeks after the files are delivered, the team is back in discord. The problem was never the layout—it was the absence of an approved message.",
    sections: [
      {
        heading: "Templates accelerate whatever they carry",
        paragraphs: [
          "A design template is an amplifier. When an organization has clarified its offer, agreed on its audience, and verified the claims it can defend, a template system is invaluable. It lets junior teammates produce coherent collateral in minutes without calling an agency review.",
          "However, if leadership is divided on whether the company is an enterprise consulting practice or a self-serve platform, templates only accelerate the confusion. One designer fills a slide with high-touch advisory language; another fills an Instagram card with discount pricing. Because both assets use the new corporate font, leadership assumes the brand has been executed. In reality, the company is broadcasting two contradictory propositions."
        ],
        callout: "Design cannot resolve a strategic disagreement that leadership chose not to settle."
      },
      {
        heading: "The cost of skipping verbal alignment",
        paragraphs: [
          "Visual design reviews frequently become covert arenas for unresolved positioning debates. When a CEO says, 'I don't like this header font' or 'The layout feels too corporate,' they are rarely expressing a purely aesthetic preference. More often, the typography is forcing them to confront an unstated discomfort with the audience they are addressing.",
          "By decoupling the message from the layout, teams eliminate subjective friction. If leadership reviews and formally signs off on a written messaging framework—the elevator narrative, primary pillars, and supported claims—the visual design phase proceeds with extraordinary clarity. The design is judged against a defined standard: does this visual treatment accurately represent the approved message?"
        ]
      },
      {
        heading: "A practical sequence for brand governance",
        paragraphs: [
          "To build brand equity that outlasts the founding team, creative governance must follow a non-negotiable sequence:",
          "1. Hear the constraints: Catalog verified proof points and define non-negotiable claims.",
          "2. Approve the story: Debate the strategic trade-offs and sign off on a single narrative.",
          "3. Establish visual rules: Develop typographic, spatial, and color languages anchored to that story.",
          "4. Build modular templates: Distribute tools that internal teammates can apply without daily creative oversight.",
          "When you approve the message first, the templates cease to be a gamble. They become what they were always meant to be: durable, reliable containers for a story your entire company can carry forward."
        ]
      }
    ]
  },
  {
    slug: "art-direction-is-not-the-build-and-event-creative-is-not-the-event",
    title: "Art direction is not the build, and event creative is not the event",
    subtitle: "A landing page and a gathering both need creative. They also need other work that this offer does not quietly include.",
    readTime: "7 min read",
    category: "Operations & Boundaries",
    publishNote: "Editorial note on agency scope clarity and execution boundaries",
    coreMessage: "A landing page and a gathering both need creative. They also need other work that this offer does not quietly include.",
    intro: "One of the most persistent sources of conflict in modern agency engagements is the conflation of creative direction with physical or technical execution. Because a mockup looks complete on a screen, clients reasonably imagine that deployment is a minor detail. Distinguishing the creative architecture from physical production is not a limitation—it is the prerequisite for professional excellence.",
    sections: [
      {
        heading: "The difference between page art direction and engineering",
        paragraphs: [
          "Designing the art direction for a high-converting landing page requires narrative strategy, visual hierarchy, responsive layout rules, and typographic nuance. It determines what a visitor encounters, how the value proposition unfolds, and how the eye moves across the viewport.",
          "Engineering that page, however, involves cross-browser rendering, semantic DOM architecture, asset optimization, state management, security headers, form payload validation, and server infrastructure. To pretend that creating the Figma frame is identical to deploying production software is a disservice to both disciplines. Sable delivers meticulous art direction and responsive specifications so your software engineers can execute with absolute clarity."
        ],
        callout: "A beautiful design file without engineering is a blueprint; engineering without creative direction is an empty warehouse."
      },
      {
        heading: "Event creative vs. physical event production",
        paragraphs: [
          "A parallel misunderstanding occurs with live events and brand experiences. Shaping the narrative arc of an executive gathering, designing stage graphics, scripting keynote pacing, and curating spatial identity is essential creative strategy. It gives the gathering its cultural gravity.",
          "Physical event production, however, is an entirely different operational undertaking. It requires municipal permit filings, venue leases, physical truss rigging, acoustic engineering, union crew oversight, catering logistics, waste management, and on-site emergency protocols. Unless a separate contract explicitly mandates physical production management, Sable stays strictly within strategic and creative direction."
        ]
      },
      {
        heading: "Why explicit boundaries protect client outcomes",
        paragraphs: [
          "When agencies blur these boundaries, budgets are consumed by surprise operational overhead rather than rigorous creative thinking. By defining exactly where creative direction stops and technical or physical implementation begins, our clients maintain total transparency over vendor selection, technical stack choices, and budget allocation.",
          "Sable ensures your creative foundation is rock solid, fully documented, and structured so the next engineer, printer, or event producer can pick it up and execute without guesswork."
        ]
      }
    ]
  }
];
