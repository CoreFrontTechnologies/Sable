import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Shield,
  Layers,
  Sparkles,
  FileCheck,
  CheckCircle,
  Clock,
  Compass,
  Briefcase,
  Users,
  Terminal,
  FileText,
  ChevronRight,
} from "lucide-react";
import InteractiveStoryStudio from "@/components/InteractiveStoryStudio";
import CallToAction from "@/components/CallToAction";
import { servicesData } from "@/data/services";
import { processStages, operatingPrinciples } from "@/data/approach";
import { industriesData } from "@/data/industries";
import { articlesData } from "@/data/insights";

export default function HomePage() {
  return (
    <div className="relative">
      {/* =========================================================================
          SECTION 1 — HERO
          ========================================================================= */}
      <section className="relative pt-12 pb-20 lg:pt-16 lg:pb-28 bg-[#FBF8F1] overflow-hidden border-b border-[#EBE4D8]">
        {/* Subtle grid pattern background matching Mailwright */}
        <div className="absolute inset-0 bg-grid-lines pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto space-y-6 mb-12 lg:mb-16">
            {/* Small introductory label */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3EDE2] border border-[#E0D7C8]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A84B29]" />
              <span className="text-[11px] font-mono tracking-widest text-[#736657] uppercase font-semibold">
                BRAND, CREATIVE &amp; LAUNCH STRATEGY
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-editorial text-4xl sm:text-6xl lg:text-7xl text-[#161311] tracking-tight leading-[1.08] font-normal">
              A brand and a launch the next person can carry.
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-xl text-[#5A524A] max-w-2xl mx-auto leading-relaxed font-light">
              Sable helps teams decide the message, the identity, and the creative for a campaign or a launch.
              Creative direction stays separate from engineering implementation. Event strategy and creative stay separate from physical event production.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#A84B29] hover:bg-[#8E3D20] text-white text-sm font-medium px-7 py-3.5 rounded-full shadow-soft transition-colors"
              >
                <span>Shape a brand or launch</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 bg-white/80 hover:bg-white text-[#161311] border border-[#DDD3C4] text-sm font-medium px-6 py-3.5 rounded-full transition-colors"
              >
                <span>See an illustrative scenario</span>
              </Link>
            </div>

            {/* Micro Boundary Tagline */}
            <div className="pt-2">
              <p className="text-xs text-[#8C8073]">
                Clear positioning • Reusable identity systems • Direct handoff to your engineers
              </p>
            </div>
          </div>

          {/* Interactive Studio Demo Card matching Mailwright screenshot */}
          <div className="relative">
            <InteractiveStoryStudio />
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2 — BRAND PHILOSOPHY: ONE STORY, MANY EXPRESSIONS
          ========================================================================= */}
      <section className="py-20 lg:py-28 bg-[#F8F4EC] border-b border-[#E8DEC0]/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-block text-xs font-mono uppercase tracking-widest text-[#A84B29]">
                Brand Philosophy
              </div>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#161311] leading-tight">
                One story. A system of expressions.
              </h2>
              <div className="text-base text-[#5A524A] space-y-4 leading-relaxed">
                <p>
                  A positioning line, a visual identity, and a launch page often arrive from different rounds of feedback, so nobody can say which version is approved.
                </p>
                <p>
                  Sable brings the message, identity, and creative direction together so the people applying the work have a clear reference.
                </p>
                <p>
                  Instead of disconnected agency files, we give your team an authoritative narrative core that branches into modular visual guidelines, presentation decks, campaign assets, and art direction specifications.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/approach"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#A84B29] hover:underline"
                >
                  <span>Explore our 4-stage governance approach</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Diagram of One Approved Story branching into expressions */}
            <div className="lg:col-span-7 bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-6 sm:p-8 shadow-soft">
              <div className="text-xs font-mono text-[#8C8073] uppercase tracking-wider pb-4 border-b border-[#E8DFD0] flex items-center justify-between">
                <span>Narrative Translation Flow</span>
                <span className="text-[#A84B29]">Single Source of Truth</span>
              </div>

              {/* Central Box */}
              <div className="my-6 p-5 rounded-2xl bg-[#161311] text-[#F3EFE9] border border-[#2B2520] text-center shadow-md">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#D48B6F] block mb-1">
                  Step 01: Core Strategic Sign-Off
                </span>
                <h3 className="font-editorial text-xl sm:text-2xl text-white">
                  One Approved Story
                </h3>
                <p className="text-xs text-[#BFAF9F] mt-2 max-w-md mx-auto">
                  Audience defined • Verified claims agreed • Non-negotiable boundaries codified
                </p>
              </div>

              {/* Downward Branching Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  {
                    num: "01",
                    title: "Visual Identity",
                    desc: "Wordmark, typography scale & color specs",
                  },
                  {
                    num: "02",
                    title: "Campaign System",
                    desc: "12-part reusable digital layout files",
                  },
                  {
                    num: "03",
                    title: "Social Templates",
                    desc: "Modular templates team applies directly",
                  },
                  {
                    num: "04",
                    title: "Sales Narrative",
                    desc: "Master pitch deck & executive one-pager",
                  },
                  {
                    num: "05",
                    title: "Art Direction",
                    desc: "Landing-page hierarchy for engineering",
                  },
                  {
                    num: "06",
                    title: "Launch Creative",
                    desc: "Sequencing & milestone event themes",
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="p-4 rounded-xl bg-[#F6F1E7] border border-[#E4DAC9] hover:border-[#A84B29] transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-mono text-[#A84B29]">
                        → {item.num}
                      </span>
                      <span className="text-[10px] font-mono text-[#8C8073]">
                        Derived
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-[#161311]">
                      {item.title}
                    </div>
                    <p className="text-xs text-[#686057] mt-1 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3 — THE PROBLEM
          ========================================================================= */}
      <section className="py-20 lg:py-28 bg-[#FBF8F1] border-b border-[#EBE4D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29] block mb-3">
              The Structural Friction
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#161311] leading-tight">
              The story, the pictures, and the page are being invented separately.
            </h2>
            <p className="mt-6 text-base sm:text-lg text-[#5A524A] leading-relaxed">
              When distinct groups create messaging, design collateral, and web infrastructure without an approved baseline, the brand fractures across every release.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-[#FCFAF6] border border-[#DDD3C2] space-y-4">
              <div className="w-10 h-10 rounded-full bg-[#F4EDE2] border border-[#E0D5C3] flex items-center justify-center text-[#A84B29] font-mono text-sm font-bold">
                01
              </div>
              <h3 className="font-editorial text-xl text-[#161311]">
                Contradictory Feedback Rounds
              </h3>
              <p className="text-sm text-[#5A524A] leading-relaxed">
                Founders, marketing managers, and sales reps describe the company differently. Because no single story was signed off, design reviews turn into positioning arguments.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#FCFAF6] border border-[#DDD3C2] space-y-4">
              <div className="w-10 h-10 rounded-full bg-[#F4EDE2] border border-[#E0D5C3] flex items-center justify-center text-[#A84B29] font-mono text-sm font-bold">
                02
              </div>
              <h3 className="font-editorial text-xl text-[#161311]">
                Engineers Improvise from Unclear Briefs
              </h3>
              <p className="text-sm text-[#5A524A] leading-relaxed">
                Software teams are handed wireframes without settled copy. Engineers are forced to guess copy hierarchy, resulting in confusing product experiences and endless rework.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#FCFAF6] border border-[#DDD3C2] space-y-4">
              <div className="w-10 h-10 rounded-full bg-[#F4EDE2] border border-[#E0D5C3] flex items-center justify-center text-[#A84B29] font-mono text-sm font-bold">
                03
              </div>
              <h3 className="font-editorial text-xl text-[#161311]">
                Creative Mistaken for Operations
              </h3>
              <p className="text-sm text-[#5A524A] leading-relaxed">
                An event concept deck is mistaken for production, or a landing-page art direction is mistaken for functioning software. Scope confusion creates friction between partners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4 — WHO SABLE WORKS WITH
          ========================================================================= */}
      <section className="py-20 lg:py-28 bg-[#F4EFE6] border-b border-[#E3DACB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
              Audience Alignment
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#161311]">
              Built around the people carrying the story forward.
            </h2>
            <p className="text-base text-[#5A524A]">
              We design systems for the leaders and operators who must communicate value repeatedly after the strategy workshop ends.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* 1. Founders */}
            <div className="bg-[#FCFAF6] border border-[#DDD3C3] rounded-3xl p-8 hover:border-[#A84B29] transition-all">
              <div className="flex items-center justify-between pb-4 border-b border-[#EAE1D3] mb-4">
                <span className="text-xs font-mono text-[#A84B29] font-semibold">
                  01 / LAUNCH ALIGNMENT
                </span>
                <span className="text-xs text-[#8C8073]">Founders &amp; Execs</span>
              </div>
              <h3 className="font-editorial text-2xl text-[#161311] mb-3">
                Founders preparing a public launch
              </h3>
              <p className="text-sm text-[#5A524A] leading-relaxed">
                The story, the identity, and the first page need to agree. The team also needs a guide it can use after the workshop, without starting the argument again.
              </p>
            </div>

            {/* 2. Marketing leads */}
            <div className="bg-[#FCFAF6] border border-[#DDD3C3] rounded-3xl p-8 hover:border-[#A84B29] transition-all">
              <div className="flex items-center justify-between pb-4 border-b border-[#EAE1D3] mb-4">
                <span className="text-xs font-mono text-[#A84B29] font-semibold">
                  02 / CAMPAIGN VELOCITY
                </span>
                <span className="text-xs text-[#8C8073]">Marketing Directors</span>
              </div>
              <h3 className="font-editorial text-2xl text-[#161311] mb-3">
                Marketing leads
              </h3>
              <p className="text-sm text-[#5A524A] leading-relaxed">
                Campaigns are being redesigned from scratch each time. The useful work is a message and a small system people can apply without calling for a new concept.
              </p>
            </div>

            {/* 3. Sales leaders */}
            <div className="bg-[#FCFAF6] border border-[#DDD3C3] rounded-3xl p-8 hover:border-[#A84B29] transition-all">
              <div className="flex items-center justify-between pb-4 border-b border-[#EAE1D3] mb-4">
                <span className="text-xs font-mono text-[#A84B29] font-semibold">
                  03 / COMMERCIAL NARRATIVE
                </span>
                <span className="text-xs text-[#8C8073]">Sales &amp; Revenue Leads</span>
              </div>
              <h3 className="font-editorial text-2xl text-[#161311] mb-3">
                Sales leaders
              </h3>
              <p className="text-sm text-[#5A524A] leading-relaxed">
                Decks and one-pagers have drifted away from the story leadership thinks is approved. Narrative assets should come from that story, not from the last deal.
              </p>
            </div>

            {/* 4. Launch owners */}
            <div className="bg-[#FCFAF6] border border-[#DDD3C3] rounded-3xl p-8 hover:border-[#A84B29] transition-all">
              <div className="flex items-center justify-between pb-4 border-b border-[#EAE1D3] mb-4">
                <span className="text-xs font-mono text-[#A84B29] font-semibold">
                  04 / EVENT CREATIVE
                </span>
                <span className="text-xs text-[#8C8073]">Program &amp; Event Leads</span>
              </div>
              <h3 className="font-editorial text-2xl text-[#161311] mb-3">
                Launch owners
              </h3>
              <p className="text-sm text-[#5A524A] leading-relaxed">
                You need the sequence and the creative for a moment. You do not need that work confused with booking a room or building the page in code.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5 — SERVICES
          ========================================================================= */}
      <section className="py-20 lg:py-28 bg-[#FBF8F1] border-b border-[#EBE4D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29] block mb-3">
                Disciplines &amp; Practices
              </span>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#161311] leading-tight">
                From the message to the materials that carry it.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#A84B29] hover:underline"
            >
              <span>Explore all services in detail</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((s) => (
              <div
                key={s.slug}
                className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-7 flex flex-col justify-between hover:border-[#A84B29] transition-colors group shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono text-[#A84B29] font-bold">
                      {s.number}
                    </span>
                    <span className="text-[11px] font-mono text-[#8C8073]">
                      Practice
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl text-[#161311] mb-2 group-hover:text-[#A84B29] transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-xs font-medium text-[#7D7164] mb-4 italic">
                    "{s.tagline}"
                  </p>
                  <p className="text-sm text-[#5A524A] leading-relaxed mb-6">
                    {s.problem}
                  </p>

                  <div className="pt-4 border-t border-[#EAE1D3] space-y-2">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#8C8073]">
                      What you receive:
                    </div>
                    <ul className="text-xs text-[#5A524A] space-y-1.5">
                      {s.deliverables.slice(0, 3).map((d, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-[#A84B29]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#EAE1D3]">
                  <Link
                    href={`/services/${s.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#161311] group-hover:text-[#A84B29] transition-colors"
                  >
                    <span>Read practice specifications</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6 — THE SABLE APPROACH
          ========================================================================= */}
      <section className="py-20 lg:py-28 bg-[#F8F4EC] border-b border-[#E8DEC0]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
              Four-Stage Method
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#161311]">
              Approve the story, then make the pieces that carry it.
            </h2>
            <p className="text-base text-[#5A524A]">
              A disciplined sequence designed to eliminate wasted creative cycles and guarantee clear handoff to engineering and operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processStages.map((stage) => (
              <div
                key={stage.step}
                className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#161311] text-[#EAE0D2] font-mono text-xs flex items-center justify-center mb-6">
                    {stage.step}
                  </div>
                  <h3 className="font-editorial text-xl text-[#161311] mb-2">
                    {stage.title}
                  </h3>
                  <p className="text-xs font-medium text-[#A84B29] mb-4">
                    {stage.tagline}
                  </p>
                  <p className="text-xs text-[#5A524A] leading-relaxed mb-6">
                    {stage.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EAE1D3] text-[11px] text-[#7A6F62]">
                  <strong className="text-[#161311]">Non-negotiable:</strong>{" "}
                  {stage.firmBoundary}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7 — THREE OPERATING PRINCIPLES
          ========================================================================= */}
      <section className="py-20 lg:py-28 bg-[#161311] text-[#E8E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#D48B6F]">
              Operating Discipline
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#F2ECE1]">
              Three Operating Principles
            </h2>
            <p className="text-sm sm:text-base text-[#A89D8F]">
              How Sable maintains strategic clarity without confusing creative direction with physical or technical implementation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {operatingPrinciples.map((op) => (
              <div
                key={op.number}
                className="bg-[#1C1815] border border-[#332A24] rounded-3xl p-8 space-y-4"
              >
                <span className="text-xs font-mono text-[#A84B29]">
                  {op.number} / RULE
                </span>
                <h3 className="font-editorial text-2xl text-[#F2ECE1]">
                  {op.title}
                </h3>
                <p className="text-xs font-mono text-[#D48B6F] leading-snug">
                  {op.highlight}
                </p>
                <p className="text-sm text-[#A89D8F] leading-relaxed">
                  {op.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8 — INDUSTRIES AND USE CASES
          ========================================================================= */}
      <section className="py-20 lg:py-28 bg-[#FBF8F1] border-b border-[#EBE4D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29] block mb-3">
                Sector Applications
              </span>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#161311] leading-tight">
                Where a clearer creative system makes a difference.
              </h2>
              <p className="mt-4 text-sm text-[#73685C]">
                These are situations the offer is designed for, not claims of completed client work in each industry.
              </p>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#A84B29] hover:underline"
            >
              <span>View full industry breakdowns</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {industriesData.map((ind) => (
              <div
                key={ind.id}
                className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-8 flex flex-col justify-between hover:border-[#A84B29] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono text-[#A84B29] font-medium uppercase">
                      {ind.badge}
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl text-[#161311] mb-2">
                    {ind.title}
                  </h3>
                  <p className="text-sm font-medium text-[#7A6F62] mb-4">
                    {ind.headline}
                  </p>
                  <p className="text-sm text-[#5A524A] leading-relaxed mb-6">
                    {ind.context}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EAE1D3] text-xs text-[#8C8073]">
                  <strong className="text-[#161311]">Scope Boundary:</strong>{" "}
                  {ind.scopeBoundaries}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 9 — ILLUSTRATIVE WORK: SCENARIO
          ========================================================================= */}
      <section className="py-20 lg:py-28 bg-[#F4EFE6] border-b border-[#E3DACB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FCFAF6] border-2 border-[#D8CEBE] rounded-3xl p-8 sm:p-12 shadow-soft">
            {/* Prominent Disclaimer Badge required by prompt */}
            <div className="mb-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-xs font-mono font-semibold">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>Illustrative scenario — not a real client engagement or reported result.</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
                  Conceptual Case Study
                </span>
                <h2 className="font-editorial text-3xl sm:text-5xl text-[#161311]">
                  A brand package, broken into usable parts.
                </h2>
                <p className="text-sm sm:text-base text-[#5A524A] leading-relaxed">
                  How a fictional SaaS startup scope could be counted: 6 stakeholder interviews, 2 positioning routes, 1 approved identity direction, 12 social templates, 1 landing-page art direction, and 1 practical brand guide.
                </p>
                <div className="p-4 rounded-2xl bg-[#EFE8DC] border border-[#DDD3C2] text-xs text-[#5C5349] space-y-2">
                  <p className="font-semibold text-[#161311]">
                    The 23 Named Deliverable Items:
                  </p>
                  <p>
                    6 interviews + 2 routes + 1 approved identity + 12 templates + 1 art direction + 1 guide = 23 named items. 12 of those 23 are social templates. None of the 23 is a visitor, a sign-up, or revenue.
                  </p>
                </div>
                <div>
                  <Link
                    href="/work"
                    className="inline-flex items-center gap-2 bg-[#A84B29] hover:bg-[#8E3D20] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors"
                  >
                    <span>Explore the illustrative scenario</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#161311] text-[#E8E2D9] rounded-2xl p-6 border border-[#2F2722] space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#2C2520]">
                  <span className="text-xs font-mono text-[#D48B6F]">
                    Sample Scenario Ledger
                  </span>
                  <span className="text-[10px] font-mono text-[#10B981]">
                    UNBUILT / MODEL
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-[#241F1C]">
                    <span className="text-[#9E9284]">Stakeholder interviews</span>
                    <span className="font-mono text-white">6</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#241F1C]">
                    <span className="text-[#9E9284]">Positioning routes</span>
                    <span className="font-mono text-white">2</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#241F1C]">
                    <span className="text-[#9E9284]">Approved identity direction</span>
                    <span className="font-mono text-white">1</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#241F1C]">
                    <span className="text-[#9E9284]">Social templates</span>
                    <span className="font-mono text-white">12</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#241F1C]">
                    <span className="text-[#9E9284]">Landing-page art direction</span>
                    <span className="font-mono text-white">1</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#241F1C]">
                    <span className="text-[#9E9284]">Practical brand guide</span>
                    <span className="font-mono text-white">1</span>
                  </div>
                  <div className="flex justify-between pt-2 text-[#D48B6F] font-bold">
                    <span>Total Named Items</span>
                    <span className="font-mono text-white">23</span>
                  </div>
                </div>
                <p className="text-[11px] text-[#7A6F62] italic pt-1">
                  Adoption and review cycles are the qualitative measures; no revenue or conversion claims.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 10 — INSIGHTS (NOTES ON THE WORK)
          ========================================================================= */}
      <section className="py-20 lg:py-28 bg-[#FBF8F1] border-b border-[#EBE4D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29] block mb-3">
                Strategic Writings
              </span>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#161311] leading-tight">
                Notes on the work, not a library of claimed results.
              </h2>
            </div>
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#A84B29] hover:underline"
            >
              <span>View all articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articlesData.map((art) => (
              <article
                key={art.slug}
                className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-8 sm:p-10 flex flex-col justify-between hover:border-[#A84B29] transition-all group"
              >
                <div>
                  <div className="flex items-center gap-3 text-xs font-mono text-[#8C8073] mb-4">
                    <span className="text-[#A84B29]">{art.category}</span>
                    <span>•</span>
                    <span>{art.readTime}</span>
                  </div>
                  <h3 className="font-editorial text-2xl sm:text-3xl text-[#161311] group-hover:text-[#A84B29] transition-colors mb-4">
                    {art.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#5A524A] leading-relaxed mb-6 font-light">
                    {art.subtitle}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#EAE1D3] flex items-center justify-between">
                  <span className="text-xs text-[#8C8073]">Editorial Note</span>
                  <Link
                    href={`/insights/${art.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#161311] group-hover:text-[#A84B29]"
                  >
                    <span>Read full memo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 11 — FINAL CTA
          ========================================================================= */}
      <CallToAction />
    </div>
  );
}
