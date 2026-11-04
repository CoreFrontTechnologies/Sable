import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Layers, GitBranch, Shield, ArrowDown } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CallToAction from "@/components/CallToAction";
import { processStages, operatingPrinciples } from "@/data/approach";

export const metadata = {
  title: "Our Approach",
  description:
    "Approve the story, then make the pieces that carry it. Our 4-stage creative strategy and governance process.",
};

export default function ApproachPage() {
  return (
    <div className="bg-[#FBF8F1] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs items={[{ label: "Our Approach" }]} />
      </div>

      {/* Hero Header */}
      <section className="py-12 lg:py-20 border-b border-[#EAE2D5] bg-grid-lines">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
              Strategic Governance
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl text-[#161311] leading-tight">
              Approve the story, then make the pieces that carry it.
            </h1>
            <p className="text-base sm:text-lg text-[#5A524A] leading-relaxed max-w-3xl">
              Most brand projects stall because visual execution begins while the underlying message is still being debated. We structure the engagement into four sequential gates to guarantee consensus, protect budgets, and produce tools your team can immediately apply.
            </p>
          </div>
        </div>
      </section>

      {/* Process Flow Diagram */}
      <section className="py-12 bg-[#F8F4EC] border-b border-[#E7DEC4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-6 sm:p-10 shadow-soft">
            <div className="text-xs font-mono uppercase tracking-wider text-[#8C8073] mb-6 flex items-center justify-between">
              <span>The 4-Stage Governance Architecture</span>
              <span className="text-[#A84B29]">Sequential Gates</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
              {processStages.map((st, i) => (
                <div
                  key={st.step}
                  className="p-5 rounded-2xl bg-[#F6F1E7] border border-[#E3DAC8] relative flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-[#161311] text-[#EFE8DC]">
                        STAGE {st.step}
                      </span>
                      {i < 3 && (
                        <ArrowRight className="hidden md:block w-4 h-4 text-[#A84B29]" />
                      )}
                    </div>
                    <div className="font-editorial text-lg text-[#161311] mb-1">
                      {st.title}
                    </div>
                    <p className="text-xs text-[#686056] leading-snug">
                      {st.tagline}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E0D7C5] text-[10px] font-mono text-[#A84B29]">
                    Gate {st.step}: Sign-off required
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* In-Depth 4 Stages */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {processStages.map((stage) => (
            <div
              key={stage.step}
              id={`stage-${stage.step}`}
              className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-8 sm:p-12 shadow-soft scroll-mt-24"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#161311] text-white font-mono text-sm flex items-center justify-center font-bold">
                      {stage.step}
                    </span>
                    <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
                      Sequential Phase
                    </span>
                  </div>

                  <h2 className="font-editorial text-3xl sm:text-4xl text-[#161311]">
                    {stage.title}
                  </h2>

                  <p className="text-sm font-editorial italic text-[#786D60]">
                    "{stage.tagline}"
                  </p>
                </div>

                <div className="lg:col-span-8 space-y-6">
                  <p className="text-base text-[#5A524A] leading-relaxed">
                    {stage.description}
                  </p>

                  <div className="p-6 rounded-2xl bg-white border border-[#E5DDD0] space-y-3">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-[#161311] font-semibold">
                      Key Activities &amp; Rigor
                    </h3>
                    <div className="space-y-2.5">
                      {stage.keyActivities.map((act, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 text-xs sm:text-sm text-[#4A423B]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                          <span>{act}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Firm Boundary */}
                  <div className="p-4 rounded-xl bg-[#211C18] text-[#E0D7CC] text-xs flex items-start gap-3">
                    <ShieldCheck className="w-4 h-4 text-[#D9825F] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#F2ECE1]">Operational Boundary:</strong>{" "}
                      {stage.firmBoundary}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Three Operating Principles */}
      <section className="py-20 lg:py-28 bg-[#161311] text-[#E8E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#D48B6F]">
              Operating Discipline
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#F2ECE1]">
              Three Operating Principles
            </h2>
            <p className="text-base text-[#A89D8F]">
              The core tenets that guide every engagement, decision, and deliverable Sable produces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {operatingPrinciples.map((op) => (
              <div
                key={op.number}
                className="bg-[#1C1815] border border-[#332A24] rounded-3xl p-8 space-y-4"
              >
                <span className="text-xs font-mono text-[#A84B29]">
                  {op.number} / CORE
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

      <CallToAction />
    </div>
  );
}
