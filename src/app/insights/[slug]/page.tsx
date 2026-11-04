import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Tag, ArrowRight, BookOpen } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CallToAction from "@/components/CallToAction";
import { articlesData } from "@/data/insights";

export async function generateStaticParams() {
  return articlesData.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const article = articlesData.find((a) => a.slug === params.slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: `${article.title} | Sable Insights`,
    description: article.subtitle,
  };
}

export default function ArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const article = articlesData.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  const otherArticles = articlesData.filter((a) => a.slug !== article.slug);

  return (
    <div className="bg-[#FBF8F1] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs
          items={[
            { label: "Insights", href: "/insights" },
            { label: article.title },
          ]}
        />
      </div>

      {/* Editorial Header */}
      <article className="py-12 lg:py-20 border-b border-[#EAE2D5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-3 text-xs font-mono text-[#8C8073]">
            <span className="text-[#A84B29] uppercase tracking-wider font-semibold">
              {article.category}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-6xl text-[#161311] leading-tight">
            {article.title}
          </h1>

          <p className="font-editorial text-xl sm:text-2xl text-[#63574A] italic leading-relaxed">
            "{article.subtitle}"
          </p>

          <div className="pt-4 pb-2 border-t border-[#EAE1D3] text-xs text-[#8C8073] flex items-center justify-between">
            <span>{article.publishNote}</span>
            <span>Sable Practice Memo</span>
          </div>
        </div>
      </article>

      {/* Main Reading Flow */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Intro */}
        <div className="text-base sm:text-lg text-[#3D352F] leading-relaxed pb-12 border-b border-[#EAE1D3] font-light">
          <p>{article.intro}</p>
        </div>

        {/* Article Sections */}
        <div className="space-y-16 pt-12">
          {article.sections.map((sec, idx) => (
            <section key={idx} className="space-y-6">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#161311]">
                {sec.heading}
              </h2>

              <div className="space-y-4 text-base text-[#5A524A] leading-relaxed">
                {sec.paragraphs.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>

              {sec.callout && (
                <div className="p-6 sm:p-8 rounded-3xl bg-[#F4EFE6] border-l-4 border-[#A84B29] my-8">
                  <p className="font-editorial text-xl sm:text-2xl text-[#161311] italic">
                    "{sec.callout}"
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Related Article Read-next */}
        {otherArticles.length > 0 && (
          <div className="mt-20 pt-12 border-t border-[#EAE1D3]">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29] block mb-4">
              Next Practice Memo
            </span>
            <div className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-8 hover:border-[#A84B29] transition-colors">
              <span className="text-xs font-mono text-[#8C8073] block mb-2">
                {otherArticles[0].category} • {otherArticles[0].readTime}
              </span>
              <h3 className="font-editorial text-2xl text-[#161311] mb-2">
                <Link
                  href={`/insights/${otherArticles[0].slug}`}
                  className="hover:text-[#A84B29] transition-colors"
                >
                  {otherArticles[0].title}
                </Link>
              </h3>
              <p className="text-sm text-[#5A524A] mb-6">
                {otherArticles[0].subtitle}
              </p>
              <Link
                href={`/insights/${otherArticles[0].slug}`}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#A84B29] hover:underline"
              >
                <span>Read companion memo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>

      <CallToAction />
    </div>
  );
}
