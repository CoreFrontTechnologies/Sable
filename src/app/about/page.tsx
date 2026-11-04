import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, MapPin, Building2, CheckCircle2, AlertCircle } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CallToAction from "@/components/CallToAction";
import { companyInfo } from "@/data/company";

export const metadata = {
  title: "About Sable",
  description:
    "Brand, creative, content, and launch strategy practice. Sable is a brand of Nxtfluencez LLC.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#FBF8F1] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs items={[{ label: "About" }]} />
      </div>

      {/* Hero Header */}
      <section className="py-12 lg:py-20 border-b border-[#EAE2D5] bg-grid-lines">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
              Practice Overview &amp; Entity
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl text-[#161311] leading-tight">
              About Sable
            </h1>
            <p className="text-xl sm:text-2xl font-editorial italic text-[#5A524A] max-w-3xl">
              "A brand and a launch the next person can carry."
            </p>
          </div>
        </div>
      </section>

      {/* Core Philosophy and Statement */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Narrative */}
            <div className="lg:col-span-7 space-y-8">
              <div className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-8 sm:p-10 space-y-6 shadow-soft">
                <span className="text-xs font-mono uppercase tracking-wider text-[#A84B29]">
                  Practice Scope
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#161311]">
                  What Sable Is
                </h2>
                <div className="text-sm sm:text-base text-[#5A524A] space-y-4 leading-relaxed">
                  <p>
                    Sable is the brand, creative, content, and launch practice described on these pages.
                  </p>
                  <p>
                    The work covers strategy and messaging, visual identity, campaign creative and design systems, photo and video coordination, sales and narrative assets, and launch or experience creative.
                  </p>
                  <p>
                    Sable is not simply a graphic design studio, a social media agency, a web development company, or an event production company. Its value is in helping teams establish one approved story and create the strategic and creative materials that allow that story to be applied consistently by the people responsible for executing it.
                  </p>
                </div>
              </div>

              {/* Strict Non-Invention Policy */}
              <div className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-8 sm:p-10 space-y-4">
                <span className="text-xs font-mono uppercase tracking-wider text-[#8C8073]">
                  Accuracy Principles
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#161311]">
                  What We State and What We Do Not
                </h2>
                <div className="text-sm text-[#5A524A] space-y-3 leading-relaxed">
                  <p>
                    These pages do not claim a founding year, a headcount, a client list, or an industry rank. The domain for this name is unconfirmed.
                  </p>
                  <p>
                    No client logos or testimonials are published, and no other company's design is used as a reference.
                  </p>
                  <p>
                    Sable does not fabricate real-world case studies or create synthetic testimonials. All work shown on the Work page is transparently labeled as illustrative scenario models.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Entity Card & Boundaries */}
            <div className="lg:col-span-5 space-y-8">
              {/* Legal Operator Box */}
              <div className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-8 space-y-6 shadow-soft">
                <div className="flex items-center gap-2 text-xs font-mono text-[#A84B29] uppercase tracking-wider">
                  <Building2 className="w-4 h-4" />
                  <span>Legal Operator</span>
                </div>

                <div className="space-y-2">
                  <div className="font-editorial text-xl text-[#161311]">
                    Nxtfluencez LLC
                  </div>
                  <p className="text-xs text-[#5A524A] leading-relaxed">
                    Sable is a brand of Nxtfluencez LLC, a limited liability company registered in Delaware, United States.
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EAE1D3] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#8C8073] uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Company Address</span>
                  </div>
                  <p className="text-xs font-mono text-[#161311]">
                    8 The Green<br />
                    STE A<br />
                    Dover, DE 19901<br />
                    United States
                  </p>
                  <p className="text-[11px] text-[#7A6F62] italic pt-1">
                    This is the company address supplied for the site. It is not described as a place to visit.
                  </p>
                </div>
              </div>

              {/* Two Fundamental Boundaries */}
              <div className="bg-[#1C1815] text-[#E8E2D9] border border-[#332A24] rounded-3xl p-8 space-y-6">
                <div className="flex items-center gap-2 text-xs font-mono text-[#D48B6F] uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 text-[#A84B29]" />
                  <span>Two Operational Boundaries</span>
                </div>

                <div className="space-y-4 text-xs text-[#C8BEB0] leading-relaxed">
                  <div className="p-4 rounded-xl bg-[#241F1B] border border-[#3A322C]">
                    <strong className="text-[#F2ECE1] block mb-1">
                      1. Creative Direction vs. Engineering:
                    </strong>
                    Creative direction is separate from engineering implementation. A landing-page design or art direction does not mean the website or software will be built.
                  </div>

                  <div className="p-4 rounded-xl bg-[#241F1B] border border-[#3A322C]">
                    <strong className="text-[#F2ECE1] block mb-1">
                      2. Event Creative vs. Physical Production:
                    </strong>
                    Event strategy and creative are separate from physical event production. Venue booking, crews, catering, and physical event execution are not included unless a later agreement explicitly adds them.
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
