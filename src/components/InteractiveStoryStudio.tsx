"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight, ShieldCheck, Layers, FileText, Sparkles, Terminal } from "lucide-react";

interface ExpressionMode {
  id: string;
  label: string;
  category: string;
  badge: string;
  title: string;
  verification: string;
  status: string;
  subject: string;
  body: string;
  technicalHandoff: string;
  downstreamNote: string;
}

const expressions: ExpressionMode[] = [
  {
    id: "core-story",
    label: "Core approved story",
    category: "Strategic Foundation",
    badge: "APPROVED BENCHMARK",
    title: "Executive Storyline — Leadership & Strategy Group",
    verification: "Verified: Single Source of Truth",
    status: "APPROVED BENCHMARK",
    subject: "The Baseline: 'A brand and a launch the next person can carry.'",
    body: "We clarify the offer, the audience, and the claims the business can defend before any designer touches a layout. One approved story keeps engineering, sales, and marketing from inventing three different companies.",
    technicalHandoff: "Boundary: Message sign-off required prior to asset multiplication.",
    downstreamNote: "Every downstream expression references this approved baseline."
  },
  {
    id: "visual-identity",
    label: "Visual identity",
    category: "Design Language",
    badge: "IDENTITY SYSTEM",
    title: "Typography & Color Architecture — Application Rules",
    verification: "Verified: Style Guide v1.0",
    status: "SYSTEM DEFINITION",
    subject: "Editorial Serifs, Restrained Ink, Terracotta Accent",
    body: "Headlines set in high-contrast editorial serifs to communicate intellectual weight; body copy in disciplined sans-serif. Restrained warm ivory canvas with deep ink surfaces and purposeful terracotta accents.",
    technicalHandoff: "Boundary: Typography specifications provided; font licensing acquired directly by client.",
    downstreamNote: "Rules engineered so internal non-designers maintain visual dignity."
  },
  {
    id: "campaign-system",
    label: "Campaign system",
    category: "Marketing Flow",
    badge: "MODULAR TEMPLATES",
    title: "Campaign Creative — 12-Part Digital Framework",
    verification: "Verified: Modular Components",
    status: "PRODUCTION READY",
    subject: "Announcement, Metric Spotlight, and Quote Units",
    body: "Modular layouts crafted for repetitive editorial rhythm. Rather than redesigning from a blank canvas every sprint, the team selects from 4 approved container structures that retain typographic precision.",
    technicalHandoff: "Boundary: Creative files delivered; paid media purchasing and ads management excluded.",
    downstreamNote: "Reduces revision cycles by eliminating ad-hoc conceptual restarts."
  },
  {
    id: "sales-narrative",
    label: "Sales narrative",
    category: "Commercial Collateral",
    badge: "PITCH ASSET",
    title: "Executive Deck & One-Pager — Commercial Architecture",
    verification: "Verified: Value Props Aligned",
    status: "COMMERCIAL RELEASE",
    subject: "10-Slide Investor & Enterprise Master Presentation",
    body: "Transforms abstract technological capability into a defensible commercial proposition. Slide 01 opens with market friction, Slide 03 details the proprietary mechanism, Slide 06 outlines unit economics without hyperbole.",
    technicalHandoff: "Boundary: Presentation files delivered; sales quotas and closing calls excluded.",
    downstreamNote: "Gives commercial reps an unshakeable narrative they actually open."
  },
  {
    id: "landing-art-direction",
    label: "Landing-page art direction",
    category: "Digital Architecture",
    badge: "ART DIRECTION ONLY",
    title: "Digital Art Direction — Responsive Viewport Framework",
    verification: "Verified: Responsive Wireframes",
    status: "READY FOR DEV HANDOFF",
    subject: "Viewport Hierarchy: Editorial Hero, Proof Grid, Form Logic",
    body: "Art direction specifies section cadence, typographic scale ratios (H1: 56px, Body: 18px), interaction states, and contrast ratios. Delivered as comprehensive design blueprints for your software engineering team.",
    technicalHandoff: "Boundary: Art direction blueprint only. Web development & software engineering remain separate.",
    downstreamNote: "Engineers receive unambiguous visual specs without guesswork."
  },
  {
    id: "launch-creative",
    label: "Launch creative",
    category: "Milestone Sequencing",
    badge: "EXPERIENCE CADENCE",
    title: "Launch Arc & Key Visuals — Public Debut Strategy",
    verification: "Verified: Sequence Blueprint",
    status: "CADENCE BLUEPRINT",
    subject: "Phase 1 Teaser → Phase 2 Milestone Reveal → Phase 3 Deep Dive",
    body: "Coordinates the strategic choreography of public unveiling: teaser art, keynote slide choreography, digital event badges, and announcement press graphics structured over a 3-week sequence.",
    technicalHandoff: "Boundary: Creative sequence only. Venue contracts, physical crews & catering are excluded.",
    downstreamNote: "Establishes cultural gravity while keeping physical production distinct."
  }
];

export default function InteractiveStoryStudio() {
  const [activeTab, setActiveTab] = useState<string>("core-story");
  const [toneFilter, setToneFilter] = useState<string>("");
  const [appliedTone, setAppliedTone] = useState<string>("");
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);

  const current = expressions.find((e) => e.id === activeTab) || expressions[0];

  const handleApplyTone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!toneFilter.trim()) return;
    setAppliedTone(toneFilter);
    setFeedbackNotice(`Applied lens: "${toneFilter}". Expression updated for review.`);
    setTimeout(() => setFeedbackNotice(null), 3500);
  };

  const handlePresetTone = (preset: string) => {
    setToneFilter(preset);
    setAppliedTone(preset);
    setFeedbackNotice(`Adjusted perspective: "${preset}".`);
    setTimeout(() => setFeedbackNotice(null), 3500);
  };

  return (
    <div className="bg-[#141210] text-[#E8E2D9] rounded-3xl border border-[#2D2723] p-6 sm:p-8 shadow-card-dark max-w-4xl mx-auto overflow-hidden">
      {/* Studio Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#29231E] gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono tracking-wider text-[#A89D8F] uppercase">
              SAMPLE DATA
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
          </div>
          <p className="text-xs text-[#8C8073] mt-0.5">
            Interactive brand system studio. One approved story expressed through 6 creative deliverables.
          </p>
        </div>

        {/* Status badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#241F1B] border border-[#3A322C] text-[#C4B7A6]">
            {current.category}
          </span>
          <span className="inline-flex items-center text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#3B2016] border border-[#6B321D] text-[#E8A58D]">
            {current.badge}
          </span>
        </div>
      </div>

      {/* Tabs - Pill Selectors matching Mailwright */}
      <div className="pt-6 pb-5 flex flex-wrap gap-2 border-b border-[#241F1C]">
        {expressions.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`text-xs px-3.5 py-1.5 rounded-full font-medium transition-all ${
                isActive
                  ? "bg-[#EFE8DC] text-[#161311] shadow-xs"
                  : "bg-[#211C18] text-[#9E9284] hover:text-[#E8E2D9] hover:bg-[#2B2520] border border-[#332B25]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Main Preview Container */}
      <div className="mt-6 space-y-5">
        <div className="bg-[#1C1815] border border-[#302823] rounded-2xl p-5 sm:p-6 space-y-4">
          {/* Metadata Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#2C241F]">
            <div>
              <h4 className="text-sm font-semibold text-[#F2ECE1]">
                {current.title}
              </h4>
              <p className="text-[11px] font-mono text-[#10B981] mt-0.5 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {current.verification}
              </p>
            </div>
            <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-sm bg-[#27211C] text-[#9E9182] border border-[#3A322B] self-start sm:self-auto">
              {current.status}
            </span>
          </div>

          {/* Subject & Expression Body */}
          <div className="space-y-2">
            <div className="text-xs font-mono text-[#D48B6F]">
              Subject: <span className="text-[#F2ECE1] font-sans font-medium">{current.subject}</span>
            </div>
            <div className="bg-[#141210] border border-[#27211C] rounded-xl p-4 text-xs sm:text-sm text-[#DDD4C7] leading-relaxed">
              <p>{current.body}</p>
              {appliedTone && (
                <div className="mt-3 pt-3 border-t border-[#29221C] text-xs text-[#C89B84] flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 shrink-0 text-[#A84B29]" />
                  <span>
                    Perspective layer active: <strong className="text-[#F2ECE1]">{appliedTone}</strong>
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Scope Boundary Notification */}
          <div className="bg-[#241D18] border border-[#443226] rounded-xl p-3 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#A84B29] shrink-0 mt-0.5" />
            <div className="text-xs text-[#BFAF9F] leading-snug">
              <span className="font-semibold text-[#E8C5B5]">Scope Boundary:</span>{" "}
              {current.technicalHandoff}
            </div>
          </div>
        </div>

        {/* Perspective modifier (inspired by Mailwright's 'Ask draft to change') */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-[#C4B7A6]">
              Test message translation lens:
            </label>
            <span className="text-[11px] text-[#7A6F62] hidden sm:inline">
              Simulates downstream team adoption
            </span>
          </div>

          <form onSubmit={handleApplyTone} className="flex gap-2">
            <input
              type="text"
              value={toneFilter}
              onChange={(e) => setToneFilter(e.target.value)}
              placeholder="e.g. Founder clarity, enterprise restraint, commercial focus..."
              className="flex-1 bg-[#191513] border border-[#332A24] rounded-xl px-4 py-2 text-xs text-[#E8E2D9] placeholder-[#6E6357] focus:outline-hidden focus:border-[#A84B29]"
            />
            <button
              type="submit"
              className="bg-[#2B231E] hover:bg-[#382F28] text-white text-xs font-medium px-4 py-2 rounded-xl border border-[#44372F] transition-colors"
            >
              Apply
            </button>
          </form>

          {/* Quick preset buttons */}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => handlePresetTone("Founder launch clarity")}
              className="text-[11px] bg-[#1F1A16] hover:bg-[#2A231E] text-[#A89D8F] hover:text-[#E8E2D9] px-2.5 py-1 rounded-lg border border-[#2F2620] transition-colors"
            >
              Founder clarity
            </button>
            <button
              type="button"
              onClick={() => handlePresetTone("Enterprise institutional restraint")}
              className="text-[11px] bg-[#1F1A16] hover:bg-[#2A231E] text-[#A89D8F] hover:text-[#E8E2D9] px-2.5 py-1 rounded-lg border border-[#2F2620] transition-colors"
            >
              Enterprise restraint
            </button>
            <button
              type="button"
              onClick={() => handlePresetTone("Commercial sales cadence")}
              className="text-[11px] bg-[#1F1A16] hover:bg-[#2A231E] text-[#A89D8F] hover:text-[#E8E2D9] px-2.5 py-1 rounded-lg border border-[#2F2620] transition-colors"
            >
              Commercial cadence
            </button>
          </div>

          {feedbackNotice && (
            <p className="text-xs text-[#D9825F] font-mono animate-fadeIn">
              ✓ {feedbackNotice}
            </p>
          )}
        </div>

        {/* Studio Action Buttons matching Mailwright */}
        <div className="pt-4 border-t border-[#29221C] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setFeedbackNotice(`Adopted "${current.label}" framework. Benchmark confirmed.`);
                setTimeout(() => setFeedbackNotice(null), 3000);
              }}
              className="bg-[#A84B29] hover:bg-[#8E3D20] text-white text-xs font-medium px-5 py-2.5 rounded-full transition-colors shadow-xs flex items-center gap-1.5"
            >
              <span>Adopt Direction</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setFeedbackNotice("Displaying rulebook hierarchy. Handoff specifications active.");
                setTimeout(() => setFeedbackNotice(null), 3000);
              }}
              className="bg-[#211C18] hover:bg-[#2C2520] text-[#D4C8B8] text-xs font-medium px-4 py-2.5 rounded-full border border-[#382F28] transition-colors"
            >
              Inspect Rules
            </button>
          </div>

          <span className="text-[11px] text-[#786D60] italic">
            {current.downstreamNote}
          </span>
        </div>
      </div>
    </div>
  );
}
