import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Tag } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CallToAction from "@/components/CallToAction";
import { articlesData } from "@/data/insights";

export const metadata = {
  title: "Insights & Strategic Notes",
  description:
    "Notes on the work, not a library of claimed results. Editorial perspectives on brand governance, scope boundaries, and creative systems.",
};

export default function InsightsPage() {
  return (
    <div className="bg-[#FBF8F1] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs items={[{ label: "Insights" }]} />
      </div>

      {/* Hero Header */}
      <section className="py-12 lg:py-20 border-b border-[#EAE2D5] bg-grid-lines">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
              Editorial Perspectives
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl text-[#161311] leading-tight">
              Notes on the work, not a library of claimed results.
            </h1>
            <p className="text-base sm:text-lg text-[#5A524A] leading-relaxed">
              We do not publish speculative marketing jargon or unverifiable growth hacking case studies. Below are clear notes addressing the operational realities of brand strategy, creative boundaries, and team execution.
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {articlesData.map((art) => (
              <article
                key={art.slug}
                className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-8 sm:p-12 flex flex-col justify-between hover:border-[#A84B29] transition-all group shadow-soft"
              >
                <div>
                  <div className="flex items-center gap-3 text-xs font-mono text-[#8C8073] mb-6">
                    <span className="text-[#A84B29] uppercase tracking-wider font-semibold">
                      {art.category}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {art.readTime}
                    </span>
                  </div>

                  <h2 className="font-editorial text-3xl sm:text-4xl text-[#161311] group-hover:text-[#A84B29] transition-colors mb-4 leading-tight">
                    <Link href={`/insights/${art.slug}`}>{art.title}</Link>
                  </h2>

                  <p className="text-base text-[#5A524A] leading-relaxed mb-6 font-light">
                    {art.subtitle}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#EAE1D3] flex items-center justify-between">
                  <span className="text-xs text-[#8C8073]">
                    {art.publishNote}
                  </span>
                  <Link
                    href={`/insights/${art.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#161311] group-hover:text-[#A84B29] transition-colors"
                  >
                    <span>Read full article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CallToAction />
    </div>
  );
}
