export interface ServiceData {
  slug: string;
  title: string;
  shortTitle: string;
  number: string;
  tagline: string;
  coreDescription: string;
  audience: string[];
  problem: string;
  whatWeDo: string[];
  deliverables: string[];
  outsideScope: string[];
  howProgressIsJudged: string[];
  relatedServices: { title: string; slug: string }[];
}

export const servicesData: ServiceData[] = [
  {
    slug: "brand-strategy-and-messaging",
    number: "01",
    shortTitle: "Brand Strategy & Messaging",
    title: "Brand strategy and messaging",
    tagline: "Choose the audience, the offer, and the language the company will actually repeat.",
    coreDescription: "Clarify the core brand story, define the offer with precision, and establish an approved message hierarchy that leadership, marketing, and sales can stand behind without improvising.",
    audience: [
      "Founders preparing to unveil a product or service to market",
      "Executive teams tired of hearing different descriptions in every meeting",
      "Marketing leaders seeking an agreed benchmark before launching campaigns",
      "Sales leaders whose decks have drifted away from executive positioning"
    ],
    problem: "When positioning is undecided, every deck, email, and landing page invents its own narrative. Teams end up arguing about headlines in design reviews because nobody approved the fundamental message first.",
    whatWeDo: [
      "Conduct focused stakeholder interviews to hear current disagreements and constraints",
      "Audit existing materials against what the business can legitimately substantiate",
      "Formulate distinct positioning routes with clear strategic trade-offs",
      "Define audience segmentation, core value propositions, and supporting proof points",
      "Establish a structured message hierarchy (elevator, executive, technical, commercial)",
      "Deliver clear messaging guidelines that can be applied without confusion"
    ],
    deliverables: [
      "Strategy and messaging memorandum",
      "Evaluated positioning routes with recommendations",
      "Approved message framework and proof-point ledger",
      "Core vocabulary and off-limits claims guide",
      "Narrative baseline for pitch and customer communications"
    ],
    outsideScope: [
      "Legal trademark clearance or intellectual property registration",
      "Sales quota execution or direct pipeline generation",
      "Customer support scripting and ticketing setup",
      "Technical product roadmap definitions"
    ],
    howProgressIsJudged: [
      "Leadership agreement on a single, documented messaging framework",
      "Zero conflicting claims in primary executive and marketing communications",
      "Measurable drop in review cycles for outbound narrative copy",
      "Direct adoption of the approved story by customer-facing teams"
    ],
    relatedServices: [
      { title: "Visual identity and guidelines", slug: "visual-identity-and-guidelines" },
      { title: "Sales and narrative assets", slug: "sales-and-narrative-assets" }
    ]
  },
  {
    slug: "visual-identity-and-guidelines",
    number: "02",
    shortTitle: "Visual Identity & Guidelines",
    title: "Visual identity and guidelines",
    tagline: "Set a visual direction and write a guide the team can follow without a designer in the room.",
    coreDescription: "Translate approved positioning into a distinctive, coherent visual language that establishes immediate credibility and gives internal teams practical rules for day-to-day execution.",
    audience: [
      "Growing companies that have outgrown their makeshift initial branding",
      "Companies with fragmented visual materials produced by disparate agencies",
      "Internal marketing teams needing clear visual parameters to move faster",
      "Product teams seeking brand coherence across marketing touchpoints"
    ],
    problem: "Without an unambiguous brand system, every new asset turns into a bespoke design experiment. Marketing slows down, inconsistency creeps in, and external audiences receive conflicting signals about quality.",
    whatWeDo: [
      "Explore visual territories directly anchored to the approved strategic story",
      "Craft wordmark, typography hierarchy, color palette, and graphic devices",
      "Establish photographic and imagery direction with clear curation rules",
      "Design key application proofs across digital, print, and physical formats",
      "Compile a practical, human-readable brand guide focused on real-world adoption"
    ],
    deliverables: [
      "Approved brand visual identity system (wordmark, marks, lockups)",
      "Color system with functional digital and print specifications",
      "Typographic pairing hierarchy and typesetting guidelines",
      "Image art direction principles and reference examples",
      "Practical, comprehensive brand guidelines manual"
    ],
    outsideScope: [
      "Legal trademark searches, filings, or copyright registration",
      "Full web software development or custom mobile application coding",
      "Unlimited sub-brand creation or unrelated corporate spin-offs",
      "Physical signage fabrication or production vendor management"
    ],
    howProgressIsJudged: [
      "Consistent application of typography and color across new collateral",
      "Reduction in internal queries regarding visual rules and file formats",
      "Ease of onboarding external freelancers and agency partners",
      "Observed brand recognition and coherence across touchpoints"
    ],
    relatedServices: [
      { title: "Campaign creative and design systems", slug: "campaign-creative-and-design-systems" },
      { title: "Sales and narrative assets", slug: "sales-and-narrative-assets" }
    ]
  },
  {
    slug: "campaign-creative-and-design-systems",
    number: "03",
    shortTitle: "Campaign Creative & Systems",
    title: "Campaign creative and design systems",
    tagline: "Build a campaign look and a small set of templates so the next asset does not restart the concept.",
    coreDescription: "Develop modular campaign concepts and durable layout systems that allow teams to publish varied, high-quality promotional creative without reinventing the aesthetic on every cycle.",
    audience: [
      "Marketing teams managing recurring content rhythms across channels",
      "Growth leaders wanting cohesive creative systems for experimental campaigns",
      "Brand managers tired of fragmented freelance outputs across quarters",
      "Founders wanting campaign materials that reinforce brand equity rather than erode it"
    ],
    problem: "When campaign assets are created ad hoc, designers start from a blank canvas every week. This slows delivery, dilutes brand recognition, and burns budget on repetitive conceptual work.",
    whatWeDo: [
      "Define campaign concept notes aligned with business milestones",
      "Establish art direction parameters and visual motifs for the initiative",
      "Architect flexible design template systems across digital and social formats",
      "Build modular layout components for announcements, quotes, metrics, and launches",
      "Provide clean design files and comprehensive usage rules for internal production"
    ],
    deliverables: [
      "Campaign creative concept note and strategic rationale",
      "Art-directed master layouts across key aspect ratios and dimensions",
      "Modular digital design template suite (social, display, email)",
      "Asset production rules and typographic scaling specifications",
      "Layered source design files organized for team handoff"
    ],
    outsideScope: [
      "Paid advertising media buying, bidding, or budget management",
      "Ad account setup, pixel tracking, or analytics telemetry engineering",
      "Guaranteed click-through, conversion, or revenue figures",
      "Daily community management and social media post scheduling"
    ],
    howProgressIsJudged: [
      "Turnaround speed for producing new campaign variations",
      "Visual consistency maintained across multi-week campaign flights",
      "Internal team adoption of design templates without ad-hoc departures",
      "Reduction in revision rounds between marketing and creative teams"
    ],
    relatedServices: [
      { title: "Photo, video, and content production coordination", slug: "content-production-coordination" },
      { title: "Launch and experience creative", slug: "launch-and-experience-creative" }
    ]
  },
  {
    slug: "content-production-coordination",
    number: "04",
    shortTitle: "Content Production Coordination",
    title: "Photo, video, and content production coordination",
    tagline: "Plan the pieces and coordinate capture or drafts so the work stays with the approved direction.",
    coreDescription: "Translate creative direction into precise briefs, shot lists, and editorial guidelines, ensuring photographers, filmmakers, and copywriters deliver assets that faithfully reflect the brand story.",
    audience: [
      "Marketing leaders planning brand shoots or video initiatives",
      "Teams hiring freelance directors, photographers, or animators",
      "Brands wanting their visual library to look curated rather than disjointed",
      "Founders who need clear creative parameters before investing in production"
    ],
    problem: "Hiring production crews without clear creative coordination yields beautiful footage that doesn't fit the brand story or marketing layouts. The shoot runs over budget, and the final assets sit unused.",
    whatWeDo: [
      "Develop comprehensive creative briefs for photo and video assignments",
      "Build detailed shot lists with lighting, framing, composition, and mood references",
      "Establish casting, wardrobe, environment, and prop art direction guidelines",
      "Provide pre-production creative reviews and align third-party crews on expectations",
      "Review rough cuts, contact sheets, and drafts to maintain strategic alignment"
    ],
    deliverables: [
      "Photo and video creative treatment documents",
      "Detailed shot lists and narrative storyboard concepts",
      "Crew-facing art direction and technical guidance sheets",
      "Content curation criteria and asset delivery checklists",
      "Feedback memos during post-production review cycles"
    ],
    outsideScope: [
      "Physical crew provision, camera equipment rental, or studio rental",
      "On-site catering, transport, location scouting permits, or insurance",
      "In-house production studio facilities (we coordinate, not house, physical shoots)",
      "Direct sound mixing, color grading, or complex CGI rendering"
    ],
    howProgressIsJudged: [
      "Captured footage and stills directly match the approved visual language",
      "Assets integrate cleanly into active marketing and campaign layouts",
      "Production crews report unambiguous direction and zero wasted shoot time",
      "Brand stakeholders approve final media within standard review cycles"
    ],
    relatedServices: [
      { title: "Visual identity and guidelines", slug: "visual-identity-and-guidelines" },
      { title: "Campaign creative and design systems", slug: "campaign-creative-and-design-systems" }
    ]
  },
  {
    slug: "sales-and-narrative-assets",
    number: "05",
    shortTitle: "Sales & Narrative Assets",
    title: "Sales and narrative assets",
    tagline: "Turn the approved message into the documents sales and leadership actually open.",
    coreDescription: "Craft high-leverage narrative collateral—investor decks, commercial presentations, executive one-pagers, and offer overviews—that articulate value with restraint and clarity.",
    audience: [
      "Sales leaders whose reps tell inconsistent stories across client calls",
      "Founders pitching institutional investors, strategic partners, or major enterprise accounts",
      "Commercial teams whose current decks are overloaded, disorganized, or visual mismatches",
      "Product marketing leads seeking executive summaries customers can actually digest"
    ],
    problem: "Sales representatives frequently abandon official decks because they are too abstract or difficult to navigate. Instead, they make their own makeshift slides with outdated messaging and unapproved claims.",
    whatWeDo: [
      "Structure persuasive narrative flow tailored to decision-maker psychology",
      "Synthesize complex technical offers into clear commercial propositions",
      "Design master pitch deck templates that are easy for non-designers to edit",
      "Develop concise, beautiful one-page executive summaries and capability overviews",
      "Formulate reusable objection-handling narrative blocks and case structure"
    ],
    deliverables: [
      "Master presentation narrative structure and flow chart",
      "Editorial presentation deck design in editable formats",
      "Executive one-pager and offer sheet designs",
      "Messaging cheat-sheets for commercial calls and meetings",
      "Asset handoff files with typographic and layout instructions"
    ],
    outsideScope: [
      "Cold outbound lead generation, email scraping, or appointment setting",
      "Live sales call participation or deal closing representation",
      "Guaranteed win rates, conversion metrics, or contract values",
      "CRM configuration, Salesforce/HubSpot workflow automation"
    ],
    howProgressIsJudged: [
      "Active team adoption of the master deck across standard sales cycles",
      "Elimination of rogue, self-made slide decks across the commercial team",
      "Qualitative feedback from buyers regarding pitch clarity and narrative rigor",
      "Fewer slide revision requests required for custom commercial proposals"
    ],
    relatedServices: [
      { title: "Brand strategy and messaging", slug: "brand-strategy-and-messaging" },
      { title: "Visual identity and guidelines", slug: "visual-identity-and-guidelines" }
    ]
  },
  {
    slug: "launch-and-experience-creative",
    number: "06",
    shortTitle: "Launch & Experience Creative",
    title: "Launch and experience creative",
    tagline: "Shape the creative and the sequence for a launch or an event, and keep that distinct from building or producing it.",
    coreDescription: "Architect the narrative arc, visual presence, and strategic cadence for marquee public moments—product debuts, brand announcements, and executive gatherings—without confusing creative direction with physical logistics.",
    audience: [
      "Companies preparing a major product milestone or company rebrand announcement",
      "Founders planning an invitation-only customer summit or industry showcase",
      "Marketing directors coordinating multi-touch launch sequences",
      "Teams that need an integrated creative roadmap before booking vendors"
    ],
    problem: "Launches often fail because teams mistake operational logistics for a compelling narrative moment. The venue is booked, but the story is unclear, the visual assets are rushed, and the reveal falls flat.",
    whatWeDo: [
      "Develop overarching launch concepts, narrative themes, and key announcements",
      "Map out chronological reveal sequences (teaser, reveal, deep dive, follow-up)",
      "Design key launch creative assets, teaser graphics, and digital announcement art",
      "Create experiential visual direction: stage backdrops, badge concepts, screen art",
      "Provide rigorous creative handoff packages for production vendors and engineering"
    ],
    deliverables: [
      "Launch narrative concept and sequence blueprint",
      "Announcement visual identity and digital key visual suite",
      "Event environmental art direction and aesthetic specification guide",
      "Art direction documentation for landing page and teaser digital touchpoints",
      "Clear vendor and engineering handoff specifications"
    ],
    outsideScope: [
      "Physical venue booking, site lease agreements, or location permits",
      "Hiring and managing physical event crews, audio/visual engineers, or security",
      "Catering, food & beverage contracts, hospitality, or physical registration desks",
      "Full web software engineering or custom interactive application development"
    ],
    howProgressIsJudged: [
      "Stakeholder clarity on launch narrative and roll-out milestones",
      "Timely handoff of creative assets to engineering and event vendors",
      "Adherence to visual and narrative standards across all launch touchpoints",
      "Smooth internal execution without last-minute messaging scrambles"
    ],
    relatedServices: [
      { title: "Campaign creative and design systems", slug: "campaign-creative-and-design-systems" },
      { title: "Brand strategy and messaging", slug: "brand-strategy-and-messaging" }
    ]
  }
];
