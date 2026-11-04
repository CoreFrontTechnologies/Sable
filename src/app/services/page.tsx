import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CallToAction from "@/components/CallToAction";
import { servicesData } from "@/data/services";

export const metadata = {
  title: "Services & Practices",
  description:
    "Six integrated creative strategy practices: from brand messaging to visual guidelines, campaign systems, production coordination, sales collateral, and launch creative.",
};

export default function ServicesPage() {
  return (
    <div className="bg-[#FBF8F1] min-h-screen">
      {/* Top Banner with Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs items={[{ label: "Services" }]} />
      </div>

      {/* Hero Header */}
      <section className="py-12 lg:py-16 border-b border-[#EAE2D5] relative bg-grid-lines">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
              Capabilities Overview
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl text-[#161311] leading-tight">
              From the message to the materials that carry it.
            </h1>
            <p className="text-base sm:text-lg text-[#5A524A] leading-relaxed">
              Sable structures creative strategy into six distinct practices. We help teams establish one approved story and translate that truth into practical guidelines, templates, and art direction that the next person can execute.
            </p>
          </div>
        </div>
      </section>

      {/* Services List Section */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {servicesData.map((service, index) => (
            <div
              key={service.slug}
              id={service.slug}
              className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-8 sm:p-12 shadow-soft scroll-mt-24 transition-colors hover:border-[#C4B39F]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Header Column */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#161311] text-[#EBE3D5] font-mono text-xs flex items-center justify-center font-bold">
                      {service.number}
                    </span>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#A84B29]">
                      Practice Area
                    </span>
                  </div>

                  <h2 className="font-editorial text-3xl sm:text-4xl text-[#161311]">
                    {service.title}
                  </h2>

                  <p className="text-sm font-medium text-[#7D7061] italic">
                    "{service.tagline}"
                  </p>

                  <p className="text-sm text-[#5A524A] leading-relaxed">
                    {service.coreDescription}
                  </p>

                  <div className="pt-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 bg-[#A84B29] hover:bg-[#8E3D20] text-white text-xs font-medium px-5 py-2.5 rounded-full transition-colors"
                    >
                      <span>Explore full practice specifications</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Right Details Column */}
                <div className="lg:col-span-7 space-y-6">
                  {/* The Problem */}
                  <div className="p-5 rounded-2xl bg-[#F7F2E8] border border-[#E4DAC8]">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#8C8073] mb-2">
                      The Problem Solved
                    </h4>
                    <p className="text-xs sm:text-sm text-[#5A524A] leading-relaxed">
                      {service.problem}
                    </p>
                  </div>

                  {/* Scope & Deliverables Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* What we do */}
                    <div className="p-5 rounded-2xl bg-white border border-[#E5DDD0]">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-[#161311] mb-3 font-semibold">
                        What the work involves
                      </h4>
                      <ul className="text-xs text-[#5A524A] space-y-2">
                        {service.whatWeDo.slice(0, 4).map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#A84B29] font-bold">›</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Deliverables */}
                    <div className="p-5 rounded-2xl bg-white border border-[#E5DDD0]">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-[#161311] mb-3 font-semibold">
                        Potential deliverables
                      </h4>
                      <ul className="text-xs text-[#5A524A] space-y-2">
                        {service.deliverables.slice(0, 4).map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Scope Boundary */}
                  <div className="p-4 rounded-xl bg-[#26211D] text-[#E0D7CC] text-xs flex items-start gap-3">
                    <ShieldAlert className="w-4 h-4 text-[#D9825F] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#F2ECE1]">Strict Scope Boundaries:</strong>{" "}
                      {service.outsideScope.join(" • ")}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CallToAction />
    </div>
  );
}
