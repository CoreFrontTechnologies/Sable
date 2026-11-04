export interface ProcessStage {
  step: string;
  title: string;
  tagline: string;
  description: string;
  keyActivities: string[];
  firmBoundary: string;
}

export const processStages: ProcessStage[] = [
  {
    step: "01",
    title: "Hear the constraints",
    tagline: "Interviews, the facts the company can support, and the claims that are off limits.",
    description: "Every meaningful strategy begins with an honest inventory of reality. We examine existing collateral, interview key stakeholders to uncover where internal disagreement lies, and isolate the claims the business can legitimately defend.",
    keyActivities: [
      "Targeted stakeholder interviews across executive, commercial, and operational teams",
      "Rigorous fact verification to identify verifiable capabilities vs unproven ambitions",
      "Documentation of off-limits terminology, non-negotiable boundaries, and competitor noise",
      "Analysis of current friction points in sales decks, websites, and campaign materials"
    ],
    firmBoundary: "Another company's design or marketing playbook is not a constraint we will copy. We do not design in the likeness of competitor brands."
  },
  {
    step: "02",
    title: "Approve the story",
    tagline: "A message is agreed before identity, templates, or a launch sequence multiply it.",
    description: "Design accelerates and amplifies messaging. If the message remains ambiguous or contested, visual design only creates attractive confusion. We articulate clear positioning routes, debate the trade-offs, and secure definitive sign-off on a single approved story.",
    keyActivities: [
      "Formulation of distinct, defensible positioning routes with explicit commercial trade-offs",
      "Executive alignment sessions to deliberate and finalize the chosen brand narrative",
      "Definition of the core messaging hierarchy and proof points",
      "Formal approval of the single brand story that will govern all downstream expressions"
    ],
    firmBoundary: "We do not begin layout production, visual identity, or template design until the narrative core has been formally approved by the designated project owner."
  },
  {
    step: "03",
    title: "Make the usable pieces",
    tagline: "Guides, templates, and art direction are prepared for the people who will apply them.",
    description: "With an approved story in place, we translate the narrative into practical, high-utility assets. We do not deliver theoretical 200-page manuals that gather digital dust; we engineer modular design systems, clear guidelines, and accessible templates.",
    keyActivities: [
      "Crafting the visual identity system (typography, palette, graphic language, and art direction)",
      "Building practical design templates across presentation, social, and announcement formats",
      "Developing landing-page art direction and component visual hierarchy",
      "Structured review rounds with internal team members to verify clarity and ease of use"
    ],
    firmBoundary: "Review cycles are conducted with the specific teammates who must carry the work forward, testing whether they can produce the next asset without asking for a redesign."
  },
  {
    step: "04",
    title: "Hand off the rest",
    tagline: "Engineering implementation and physical event production are named as separate work.",
    description: "A successful handoff requires crisp demarcation of roles. We provide clean design files, art direction documentation, and technical specifications, explicitly identifying what has been designed and what engineering or physical production partners must execute.",
    keyActivities: [
      "Comprehensive design asset packaging and layered source file organization",
      "Developer-ready art direction specs detailing layout proportions, typography, and states",
      "Clear briefing documentation for external production vendors, photographers, and event teams",
      "Documented scope handoff confirming the boundaries of the creative delivery"
    ],
    firmBoundary: "Engineering implementation (coding software or deploying live websites) and physical event production (venue contracts, crews, catering) are named as separate work and not left implied inside creative direction."
  }
];

export const operatingPrinciples = [
  {
    number: "01",
    title: "One approved story",
    highlight: "Design multiplies the message that was agreed.",
    description: "Design is not an independent decorative exercise. It exists to give physical form and visceral weight to an agreed commercial truth. It does not invent a second, conflicting story in the layout."
  },
  {
    number: "02",
    title: "A guide people can use",
    highlight: "The practical test is whether a teammate can make the next asset.",
    description: "A brand system fails if it requires the agency's presence for every single slide or social graphic. The standard of quality is whether an internal team can confidently create the next deliverable with minimal review cycles."
  },
  {
    number: "03",
    title: "Direction is not production",
    highlight: "Page art direction is not a site build. Event creative is not the venue.",
    description: "We are clear about our scope so projects remain disciplined and transparent. Art direction provides the visual blueprint; software engineers build the site. Event creative shapes the experience; event producers execute physical logistics."
  }
];
