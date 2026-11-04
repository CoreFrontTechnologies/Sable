import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  XCircle,
  HelpCircle,
  Layers,
  ArrowUpRight,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CallToAction from "@/components/CallToAction";
import { servicesData, ServiceData } from "@/data/services";

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const service = servicesData.find((s) => s.slug === params.slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} | Sable`,
    description: service.coreDescription,
  };
}

export default function ServicePage({
  params,
}: {
  params: { slug: string };
}) {
  const service = servicesData.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="bg-[#FBF8F1] min-h-screen">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs
          items={[
            { label: "Services", href: "/services" },
            { label: service.shortTitle },
          ]}
        />
      </div>

      {/* Hero Header */}
      <section className="py-12 lg:py-20 border-b border-[#EAE2D5] bg-grid-lines">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-[#161311] text-[#EBE3D5] font-mono text-xs flex items-center justify-center font-bold">
                {service.number}
              </span>
              <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
                PRACTICE SPECIFICATION
              </span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-6xl text-[#161311] leading-tight">
              {service.title}
            </h1>

            <p className="text-lg sm:text-2xl font-editorial italic text-[#63574A] max-w-3xl">
              "{service.tagline}"
            </p>

            <p className="text-base sm:text-lg text-[#5A524A] leading-relaxed max-w-3xl">
              {service.coreDescription}
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#A84B29] hover:bg-[#8E3D20] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors shadow-soft"
              >
                <span>Initiate scope brief</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-white/80 hover:bg-white text-[#161311] border border-[#DDD3C4] text-sm font-medium px-5 py-3 rounded-full transition-colors"
              >
                <span>View all services</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Content Column (8 cols) */}
            <div className="lg:col-span-8 space-y-16">
              {/* Who it is for */}
              <div className="space-y-4">
                <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
                  Audience Alignment
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#161311]">
                  Who this service is for
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {service.audience.map((aud, i) => (
                    <div
                      key={i}
                      className="p-5 rounded-2xl bg-[#FCFAF6] border border-[#DDD3C2] text-xs sm:text-sm text-[#5A524A] leading-relaxed flex items-start gap-3"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#A84B29] shrink-0 mt-2" />
                      <span>{aud}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* The Problem */}
              <div className="p-8 rounded-3xl bg-[#F7F2E8] border border-[#E4DAC8] space-y-4">
                <span className="text-xs font-mono uppercase tracking-widest text-[#8C8073]">
                  The Operational Challenge
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#161311]">
                  The problem it addresses
                </h2>
                <p className="text-sm sm:text-base text-[#5A524A] leading-relaxed">
                  {service.problem}
                </p>
              </div>

              {/* What Sable Does */}
              <div className="space-y-6">
                <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
                  Work Description
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#161311]">
                  What the work involves
                </h2>
                <div className="space-y-3">
                  {service.whatWeDo.map((item, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-[#FCFAF6] border border-[#E2D8C7] flex items-start gap-3 text-sm text-[#4A423B]"
                    >
                      <span className="text-xs font-mono font-bold text-[#A84B29] mt-0.5">
                        0{i + 1}
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Potential Deliverables */}
              <div className="space-y-6">
                <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
                  Tangible Outputs
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#161311]">
                  Potential deliverables
                </h2>
                <div className="p-6 rounded-3xl bg-white border border-[#DDD3C2] space-y-3">
                  {service.deliverables.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 text-sm text-[#161311] py-2 border-b border-[#F0E9DD] last:border-0"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Outside the Scope */}
              <div className="p-8 rounded-3xl bg-[#1A1715] text-[#E8E2D9] border border-[#332A24] space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#D48B6F] uppercase tracking-wider">
                  <XCircle className="w-4 h-4 text-[#A84B29]" />
                  <span>Definite Scope Boundaries</span>
                </div>
                <h3 className="font-editorial text-2xl text-[#F2ECE1]">
                  What is outside the scope
                </h3>
                <p className="text-xs text-[#A89D8F] leading-relaxed">
                  To protect the integrity of the engagement and eliminate unexpected cost creep, these areas are explicitly outside this service:
                </p>
                <ul className="space-y-2.5 text-xs text-[#C8BEB0]">
                  {service.outsideScope.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-[#A84B29] font-bold">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* How Progress Is Judged */}
              <div className="space-y-6">
                <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
                  Governance &amp; Metrics
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#161311]">
                  How progress is judged
                </h2>
                <div className="p-6 rounded-3xl bg-[#FCFAF6] border border-[#DDD3C2] space-y-3">
                  <p className="text-xs text-[#7F7466] italic mb-2">
                    Measured by internal team adoption and reduction of review friction, never fabricated traffic or revenue promises:
                  </p>
                  {service.howProgressIsJudged.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 text-sm text-[#4A423B] py-2 border-b border-[#F0E9DD] last:border-0"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#A84B29] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar Column (4 cols) */}
            <div className="lg:col-span-4 space-y-8">
              {/* Practice Summary Card */}
              <div className="p-6 rounded-3xl bg-[#FCFAF6] border border-[#DDD3C2] space-y-5 sticky top-28">
                <div className="border-b border-[#EAE1D3] pb-4">
                  <span className="text-[11px] font-mono text-[#8C8073] uppercase tracking-wider block">
                    Practice Reference
                  </span>
                  <div className="text-xl font-editorial text-[#161311] mt-1">
                    {service.shortTitle}
                  </div>
                </div>

                <div className="text-xs text-[#5A524A] space-y-3 leading-relaxed">
                  <p>
                    <strong className="text-[#161311]">Phase:</strong> Part of Sable's 4-stage governance model.
                  </p>
                  <p>
                    <strong className="text-[#161311]">Handoff:</strong> Prepared directly for the teammates or external specialists who will carry it forward.
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="block w-full text-center bg-[#A84B29] hover:bg-[#8E3D20] text-white text-xs font-medium py-3 rounded-full transition-colors shadow-soft"
                  >
                    Brief this practice
                  </Link>
                </div>

                {/* Related Services */}
                <div className="pt-6 border-t border-[#EAE1D3] space-y-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#8C8073] block">
                    Interlocking Practices
                  </span>
                  <div className="space-y-2">
                    {service.relatedServices.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/services/${rel.slug}`}
                        className="group flex items-center justify-between p-2.5 rounded-xl hover:bg-[#F2EBE0] transition-colors"
                      >
                        <span className="text-xs font-medium text-[#161311] group-hover:text-[#A84B29]">
                          {rel.title}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#A84B29] opacity-70 group-hover:opacity-100" />
                      </Link>
                    ))}
                  </div>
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
