import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  Layers,
  ArrowRight,
  Info,
  Calendar,
  BarChart2,
  ShieldCheck,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CallToAction from "@/components/CallToAction";
import { illustrativeCaseStudy } from "@/data/work";

export const metadata = {
  title: "Illustrative Work Scenario",
  description:
    "A brand package for an example SaaS startup. Illustrative scenario — not a real client engagement or reported result.",
};

export default function WorkPage() {
  return (
    <div className="bg-[#FBF8F1] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs items={[{ label: "Work", href: "/work" }, { label: "Illustrative Scenario" }]} />
      </div>

      {/* Prominent Mandatory Status Banners */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider">
              {illustrativeCaseStudy.statusLabel}
            </span>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 self-start sm:self-auto font-medium">
            {illustrativeCaseStudy.clientLabel}
          </span>
        </div>
      </div>

      {/* Hero Header */}
      <section className="py-12 lg:py-16 border-b border-[#EAE2D5] bg-grid-lines">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
              METHODOLOGICAL PROOF OF SCOPE
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl text-[#161311] leading-tight">
              {illustrativeCaseStudy.title}
            </h1>
            <p className="text-sm sm:text-base text-[#5A524A] leading-relaxed max-w-3xl">
              {illustrativeCaseStudy.disclaimer}
            </p>
          </div>
        </div>
      </section>

      {/* Main Study Body */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Content Area (8 cols) */}
            <div className="lg:col-span-8 space-y-16">
              {/* Challenge */}
              <div className="space-y-4">
                <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
                  01 / The Fictional Friction
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#161311]">
                  The Challenge
                </h2>
                <div className="p-6 rounded-3xl bg-[#FCFAF6] border border-[#DDD3C2] text-sm text-[#5A524A] leading-relaxed">
                  <p>{illustrativeCaseStudy.challenge}</p>
                </div>
              </div>

              {/* Starting Assumptions */}
              <div className="space-y-4">
                <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
                  02 / Model Parameters
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#161311]">
                  Starting Assumptions
                </h2>
                <div className="space-y-2.5">
                  {illustrativeCaseStudy.startingAssumptions.map((assump, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-white border border-[#E5DDD0] text-xs sm:text-sm text-[#4A423B] flex items-start gap-3"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#A84B29] shrink-0 mt-2" />
                      <span>{assump}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strategy */}
              <div className="space-y-4">
                <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
                  03 / Intervention Logic
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#161311]">
                  Strategy
                </h2>
                <div className="p-6 rounded-3xl bg-[#FCFAF6] border border-[#DDD3C2] text-sm text-[#5A524A] leading-relaxed">
                  <p>{illustrativeCaseStudy.strategy}</p>
                </div>
              </div>

              {/* Deliverables */}
              <div className="space-y-4">
                <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
                  04 / Scope Inventory
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#161311]">
                  Scope and Deliverables
                </h2>
                <div className="p-6 rounded-3xl bg-white border border-[#DDD3C2] space-y-3">
                  {illustrativeCaseStudy.deliverables.map((deliv, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 text-xs sm:text-sm text-[#161311] py-2 border-b border-[#F0E9DD] last:border-0"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                      <span>{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Scenario Figures Table */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
                    05 / Deliverable Audit Table
                  </span>
                  <span className="text-[11px] font-mono text-amber-800 bg-amber-100 px-2 py-0.5 rounded-sm">
                    ILLUSTRATIVE TABLE ONLY
                  </span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#161311]">
                  Scenario Figures
                </h2>

                <div className="overflow-x-auto rounded-2xl border border-[#DDD3C2] bg-white">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#F8F4EC] border-b border-[#E3DACB] text-xs font-mono text-[#7F7466] uppercase">
                        <th className="p-4">Sample figure</th>
                        <th className="p-4 text-right">Value</th>
                        <th className="p-4">Meaning</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFE8DC]">
                      {illustrativeCaseStudy.sampleFigures.map((row, idx) => (
                        <tr key={idx} className="hover:bg-[#FAF6EF]">
                          <td className="p-4 font-medium text-[#161311]">
                            {row.item}
                          </td>
                          <td className="p-4 text-right font-mono font-bold text-[#A84B29]">
                            {row.value}
                          </td>
                          <td className="p-4 text-[#5A524A]">{row.meaning}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Calculation Note */}
                <div className="p-6 rounded-2xl bg-[#F6F1E7] border border-[#E0D7C5] space-y-3">
                  <div className="font-mono text-xs sm:text-sm font-semibold text-[#161311]">
                    Calculation: {illustrativeCaseStudy.calculationNote.formula}
                  </div>
                  <p className="text-xs text-[#5A524A] leading-relaxed">
                    {illustrativeCaseStudy.calculationNote.breakdown}
                  </p>
                </div>
              </div>

              {/* Timeline & Measurement */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-3xl bg-[#FCFAF6] border border-[#DDD3C2] space-y-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#A84B29]">
                    Sequence Logic
                  </span>
                  <h3 className="font-editorial text-xl text-[#161311]">
                    Timeline
                  </h3>
                  <p className="text-xs text-[#5A524A] leading-relaxed">
                    {illustrativeCaseStudy.timeline}
                  </p>
                </div>

                <div className="p-6 rounded-3xl bg-[#FCFAF6] border border-[#DDD3C2] space-y-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#A84B29]">
                    Rigor Metrics
                  </span>
                  <h3 className="font-editorial text-xl text-[#161311]">
                    What would be measured
                  </h3>
                  <ul className="text-xs text-[#5A524A] space-y-2">
                    {illustrativeCaseStudy.whatWouldBeMeasured.map((m, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#A84B29] font-bold">›</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Limitations & Lessons */}
              <div className="p-8 rounded-3xl bg-[#1C1815] text-[#E8E2D9] border border-[#332A24] space-y-6">
                <div>
                  <h3 className="font-editorial text-2xl text-[#F2ECE1] mb-2">
                    Explicit Limitations
                  </h3>
                  <ul className="text-xs text-[#BFAF9F] space-y-2">
                    {illustrativeCaseStudy.limitations.map((lim, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#A84B29] font-bold">—</span>
                        <span>{lim}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-[#2C241F]">
                  <h3 className="font-editorial text-2xl text-[#F2ECE1] mb-2">
                    Key Lessons
                  </h3>
                  <ul className="text-xs text-[#BFAF9F] space-y-2">
                    {illustrativeCaseStudy.lessons.map((les, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                        <span>{les}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Evidence required for real publication */}
              <div className="p-6 rounded-3xl bg-white border border-[#DDD3C2] space-y-3">
                <span className="text-xs font-mono uppercase tracking-wider text-[#8C8073]">
                  Publishing Standard
                </span>
                <h3 className="font-editorial text-xl text-[#161311]">
                  Evidence required to publish this as a real case study
                </h3>
                <ul className="text-xs text-[#5A524A] space-y-2">
                  {illustrativeCaseStudy.evidenceRequiredForRealCaseStudy.map((ev, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#161311] shrink-0 mt-1.5" />
                      <span>{ev}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Summary Sidebar (4 cols) */}
            <div className="lg:col-span-4 space-y-8">
              <div className="p-6 rounded-3xl bg-[#FCFAF6] border border-[#DDD3C2] space-y-5 sticky top-28">
                <div className="border-b border-[#EAE1D3] pb-4">
                  <span className="text-[11px] font-mono text-[#8C8073] uppercase tracking-wider block">
                    Scenario Summary
                  </span>
                  <div className="text-lg font-editorial text-[#161311] mt-1">
                    Fictional SaaS Startup
                  </div>
                </div>

                <div className="text-xs text-[#5A524A] space-y-3 leading-relaxed">
                  <p>
                    <strong className="text-[#161311]">Total Named Items:</strong> 23
                  </p>
                  <p>
                    <strong className="text-[#161311]">Software Built:</strong> 0 (Art direction blueprint only)
                  </p>
                  <p>
                    <strong className="text-[#161311]">Commercial Claims:</strong> Zero revenue or traffic metrics stated.
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="block w-full text-center bg-[#A84B29] hover:bg-[#8E3D20] text-white text-xs font-medium py-3 rounded-full transition-colors shadow-soft"
                  >
                    Shape your project scope
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CallToAction />
    </div>
  );
}
