import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CallToActionProps {
  title?: string;
  description?: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
}

export default function CallToAction({
  title = "Start with the story you need to tell.",
  description = "Tell us what is being clarified or launched, who approves the story, and whether you need a message, a guide, or art direction.",
  primaryCtaText = "Shape a brand or launch",
  primaryCtaHref = "/contact",
  secondaryCtaText = "Explore our services",
  secondaryCtaHref = "/services",
}: CallToActionProps) {
  return (
    <section className="py-20 lg:py-28 bg-[#F5EFE4] border-t border-[#E5DDD0] relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-lines opacity-60 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#A84B29] mb-4">
          Initiate a Conversation
        </span>
        <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#161311] tracking-tight max-w-3xl mx-auto leading-tight">
          {title}
        </h2>
        <p className="mt-6 text-base sm:text-lg text-[#5A524A] max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={primaryCtaHref}
            className="inline-flex items-center gap-2 bg-[#A84B29] hover:bg-[#8E3D20] text-white text-sm font-medium px-7 py-3.5 rounded-full shadow-soft transition-colors"
          >
            <span>{primaryCtaText}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          {secondaryCtaText && secondaryCtaHref && (
            <Link
              href={secondaryCtaHref}
              className="inline-flex items-center gap-2 bg-white/80 hover:bg-white text-[#161311] border border-[#DDD3C4] text-sm font-medium px-6 py-3.5 rounded-full transition-colors"
            >
              <span>{secondaryCtaText}</span>
            </Link>
          )}
        </div>

        <p className="mt-8 text-xs text-[#8C8073]">
          Creative direction is separate from engineering implementation. Event strategy is separate from physical event production.
        </p>
      </div>
    </section>
  );
}
