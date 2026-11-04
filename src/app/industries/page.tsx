import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, CheckCircle2, AlertCircle } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CallToAction from "@/components/CallToAction";
import { industriesData } from "@/data/industries";

export const metadata = {
  title: "Industries & Use Cases",
  description:
    "Where a clearer creative system makes a difference. Strategic applications for software companies, professional services firms, product teams, and marquee launches.",
};

export default function IndustriesPage() {
  return (
    <div className="bg-[#FBF8F1] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs items={[{ label: "Industries & Use Cases" }]} />
      </div>

      {/* Hero Header */}
      <section className="py-12 lg:py-20 border-b border-[#EAE2D5] bg-grid-lines">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
              Strategic Fit &amp; Scenarios
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl text-[#161311] leading-tight">
              Where a clearer creative system makes a difference.
            </h1>
            <p className="text-base sm:text-lg text-[#5A524A] leading-relaxed max-w-3xl">
              Sable is engineered for commercial contexts where technical, narrative, and operational friction collide. Below are the four principal operating situations our methodology addresses.
            </p>
            {/* Strict Accuracy Notice */}
            <div className="p-4 rounded-2xl bg-[#F4EDE2] border border-[#E3DACB] flex items-start gap-3 text-xs text-[#63574A]">
              <AlertCircle className="w-4 h-4 text-[#A84B29] shrink-0 mt-0.5" />
              <span>
                <strong>Contextual Disclaimer:</strong> These descriptions illustrate situations the offer is explicitly designed for, not claims of completed client engagements in every mentioned vertical. We do not invent client rosters or claim fabricated sector awards.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Industry Breakdown Sections */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {industriesData.map((ind, index) => (
            <div
              key={ind.id}
              id={ind.id}
              className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-8 sm:p-12 shadow-soft scroll-mt-24"
            >
              <div className="max-w-4xl space-y-6">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-[#A84B29] font-bold uppercase tracking-wider">
                    Scenario 0{index + 1}
                  </span>
                  <span className="text-xs text-[#9E9284]">•</span>
                  <span className="text-xs font-mono text-[#7D7061] uppercase tracking-wider">
                    {ind.badge}
                  </span>
                </div>

                <h2 className="font-editorial text-3xl sm:text-4xl text-[#161311]">
                  {ind.title}
                </h2>

                <p className="font-editorial text-xl sm:text-2xl text-[#A84B29] italic">
                  "{ind.headline}"
                </p>

                <p className="text-base text-[#5A524A] leading-relaxed">
                  {ind.context}
                </p>

                {/* What Sable Does */}
                <div className="pt-4 border-t border-[#EAE1D3] space-y-4">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#161311] font-semibold">
                    How Sable intervenes:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {ind.whatSableDoes.map((item, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-xl bg-white border border-[#E5DDD0] text-xs sm:text-sm text-[#4A423B] flex items-start gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#A84B29] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Strict Scope Boundary Banner */}
                <div className="p-4 rounded-xl bg-[#1C1815] text-[#E8E2D9] text-xs flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#D9825F] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#F2ECE1]">Scope Demarcation:</strong>{" "}
                    {ind.scopeBoundaries}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CallToAction
        title="Clarify your sector's narrative and creative system."
        description="Tell us your market constraints, who approves the story, and which materials your team needs to adopt."
      />
    </div>
  );
}
