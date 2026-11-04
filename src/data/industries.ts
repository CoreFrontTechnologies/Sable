export interface IndustryUseCase {
  id: string;
  title: string;
  badge: string;
  headline: string;
  summary: string;
  context: string;
  whatSableDoes: string[];
  scopeBoundaries: string;
}

export const industriesData: IndustryUseCase[] = [
  {
    id: "software-companies",
    badge: "B2B & Product",
    title: "Software companies",
    headline: "Positioning, identity, and launch art direction for a product story.",
    summary: "Clear the confusion between engineering sprints and market narrative so your commercial message stands on firm, verifiable ground.",
    context: "Software ventures often build remarkable technology before deciding how to talk about it clearly. Engineering teams build features while commercial teams invent ad-hoc slides. When launch day approaches, the homepage design is debated as if visual layout could fix an undecided proposition.",
    whatSableDoes: [
      "Define clean positioning routes that translate complex technical architectures into sharp value propositions",
      "Establish an enduring visual identity and typography system built for digital interfaces",
      "Deliver high-fidelity landing page art direction and component hierarchy for your engineers to build",
      "Create modular launch asset templates for product updates, feature spotlights, and release memos"
    ],
    scopeBoundaries: "The engineering that ships the product, programs the software, or builds the web application in code is a different kind of work and is not included."
  },
  {
    id: "professional-services",
    badge: "Advisory & Practice",
    title: "Professional services firms",
    headline: "A clearer offer, a guide partners can apply, and sales narratives that stay with supported claims.",
    summary: "Help consultancies, legal practices, and specialized advisors establish an authoritative presence without resorting to empty corporate boilerplate.",
    context: "Professional practices succeed on credibility and nuance. However, partners frequently customize presentations independently, diluting the firm's stature and introducing unverified claims. The firm needs an agreed framework that communicates rigor while giving individual practitioners autonomy.",
    whatSableDoes: [
      "Distill specialized capabilities into straightforward service definitions and executive one-pagers",
      "Develop sophisticated, editorial identity guidelines that reflect intellectual authority",
      "Design presentation structures that keep partners anchored to vetted facts and legal boundaries",
      "Create client-facing narrative assets that clarify scope and expectations upfront"
    ],
    scopeBoundaries: "Practice management, legal representation, client billing systems, and business development quota fulfillment remain outside Sable's scope."
  },
  {
    id: "product-and-retail",
    badge: "Commerce & Physical Goods",
    title: "Product and retail teams",
    headline: "Campaign systems and content plans for a defined product line, designed from your own brief.",
    summary: "Build systematic creative guidelines and content roadmaps that express your product's distinct point of view without copying category conventions.",
    context: "Consumer and retail brands are under relentless pressure to feed social algorithms and launch cycles. When creative direction is absent, each photo shoot or product drop invents a new visual grammar, eroding the brand's long-term visual recognition and wasting production budgets.",
    whatSableDoes: [
      "Formulate coherent campaign concepts that spotlight product utility, materiality, and origin",
      "Design modular campaign design systems and digital asset templates across diverse formats",
      "Provide precise photo and video shot lists, lighting briefs, and art direction parameters",
      "Structure seasonal rollout calendars and editorial content guidelines"
    ],
    scopeBoundaries: "Physical manufacturing, inventory warehousing, logistics, direct studio space leasing, and paid media buying are not included."
  },
  {
    id: "launches-and-hosted-moments",
    badge: "Milestones & Experiences",
    title: "Launches and hosted moments",
    headline: "Creative and sequence for an announcement or a gathering.",
    summary: "Shape the narrative arc, visual presence, and strategic cadence for marquee public moments and invitation-only summits.",
    context: "A significant launch or private gathering is a high-leverage commercial moment. Too often, teams focus entirely on venue selection or catering contracts while the core narrative sequence, visual staging, and post-event momentum are left as an afterthought.",
    whatSableDoes: [
      "Design the conceptual theme and narrative cadence of the launch or executive gathering",
      "Establish the visual identity, environmental graphics, and screen art direction for the space",
      "Produce keynote narrative structures, presentation decks, and executive briefing packets",
      "Design digital announcement suites, digital invitation art, and attendee collateral specifications"
    ],
    scopeBoundaries: "Physical event production—including venue booking, stage construction, audio/visual crew management, catering, and on-site physical staffing—stays out of scope unless a later agreement adds it."
  }
];
