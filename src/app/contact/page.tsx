import React from "react";
import Link from "next/link";
import { Mail, MapPin, Building2, ShieldAlert } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import { companyInfo } from "@/data/company";

export const metadata = {
  title: "Contact & Project Inquiry",
  description:
    "Shape a brand or launch. Tell us what is being clarified or launched, who approves the story, and which materials are needed.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#FBF8F1] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs items={[{ label: "Contact" }]} />
      </div>

      {/* Hero Header */}
      <section className="py-12 lg:py-20 border-b border-[#EAE2D5] bg-grid-lines">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
              Project Initiation
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl text-[#161311] leading-tight">
              Shape a brand or launch.
            </h1>
            <p className="text-base sm:text-lg text-[#5A524A] leading-relaxed">
              Tell us what is being clarified or launched, who approves the story, and whether you need a message, a guide, or art direction.
            </p>
            <p className="text-xs font-mono text-[#A84B29]">
              Do not send unreleased financials or customer lists.
            </p>
          </div>
        </div>
      </section>

      {/* Main Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Form (8 cols) */}
            <div className="lg:col-span-8">
              <ContactForm />
            </div>

            {/* Right Column: Context & Boundaries (4 cols) */}
            <div className="lg:col-span-4 space-y-8">
              {/* Engagement Parameters */}
              <div className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-6 sm:p-8 space-y-5 shadow-soft">
                <span className="text-xs font-mono uppercase tracking-wider text-[#A84B29] block">
                  Engagement Guidelines
                </span>
                <h3 className="font-editorial text-xl text-[#161311]">
                  What happens next
                </h3>
                <div className="text-xs text-[#5A524A] space-y-3 leading-relaxed">
                  <p>
                    A first conversation is a conversation. A written plan happens only when both sides agree to that work.
                  </p>
                  <p>
                    Sable does not offer unpaid pitch audits, and does not commit to answering inside a fixed number of hours.
                  </p>
                  <p>
                    We do not design in the manner of another company, and we make no claims of guaranteed sales or conversion metrics.
                  </p>
                </div>
              </div>

              {/* Legal Operator Box */}
              <div className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-6 sm:p-8 space-y-4">
                <span className="text-xs font-mono uppercase tracking-wider text-[#8C8073] block">
                  Entity &amp; Address
                </span>
                <div className="text-xs text-[#5A524A] space-y-2">
                  <p className="font-semibold text-[#161311]">
                    {companyInfo.legalOperator}
                  </p>
                  <p className="font-mono text-[#4A423B]">
                    {companyInfo.address.line1}<br />
                    {companyInfo.address.line2}<br />
                    {companyInfo.address.city}, {companyInfo.address.state} {companyInfo.address.postalCode}<br />
                    {companyInfo.address.country}
                  </p>
                  <p className="italic text-[#7A6F62] pt-1">
                    {companyInfo.address.note}
                  </p>
                </div>
              </div>

              {/* Two Scope Boundaries */}
              <div className="bg-[#1C1815] text-[#E8E2D9] border border-[#332A24] rounded-3xl p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#D48B6F] uppercase">
                  <ShieldAlert className="w-4 h-4 text-[#A84B29]" />
                  <span>Firm Scope Demarcation</span>
                </div>
                <div className="text-xs text-[#BFAF9F] space-y-2.5 leading-relaxed">
                  <p>
                    1. <strong className="text-white">Engineering:</strong> Art direction and layout specs are delivered for your software engineers to code. Sable does not build web apps or deploy servers.
                  </p>
                  <p>
                    2. <strong className="text-white">Physical Events:</strong> Venue contracts, crews, catering, and physical management are not included.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
