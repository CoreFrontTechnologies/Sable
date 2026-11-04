import React from "react";
import Link from "next/link";
import { ShieldCheck, Building2, MapPin, AlertCircle, Scale, FileText } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { companyInfo } from "@/data/company";

export const metadata = {
  title: "Privacy & Legal Notice",
  description:
    "Legal operator, company address, operational scope boundaries, and privacy notice for Sable (a brand of Nxtfluencez LLC).",
};

export default function PrivacyAndLegalPage() {
  return (
    <div className="bg-[#FBF8F1] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs items={[{ label: "Privacy & Legal Notice" }]} />
      </div>

      {/* Hero Header */}
      <section className="py-12 lg:py-20 border-b border-[#EAE2D5] bg-grid-lines">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
              Legal Disclosures &amp; Boundaries
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl text-[#161311] leading-tight">
              Privacy and Legal Notice
            </h1>
            <p className="text-base sm:text-lg text-[#5A524A] leading-relaxed max-w-3xl">
              Official operating declarations, verified entity credentials, and binding scope demarcations governing all Sable materials and communications.
            </p>
          </div>
        </div>
      </section>

      {/* Main Notice Body */}
      <section className="py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Section 1: Entity & Registered Address */}
          <div className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-8 sm:p-10 space-y-6 shadow-soft">
            <div className="flex items-center gap-2 text-xs font-mono text-[#A84B29] uppercase tracking-wider">
              <Building2 className="w-4 h-4" />
              <span>01 / Legal Operator</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#161311]">
              Operating Entity
            </h2>
            <div className="text-sm text-[#5A524A] space-y-3 leading-relaxed">
              <p>
                Sable is a brand of <strong>Nxtfluencez LLC</strong>, a limited liability company registered in the State of Delaware, United States.
              </p>
              <div className="p-4 rounded-2xl bg-[#F6F1E7] border border-[#E3DAC8] font-mono text-xs text-[#2A2420] space-y-1">
                <div className="font-semibold uppercase tracking-wider text-[#736657]">
                  Supplied Company Address:
                </div>
                <div>8 The Green</div>
                <div>STE A</div>
                <div>Dover, DE 19901</div>
                <div>United States</div>
              </div>
              <p className="text-xs italic text-[#7A6F62]">
                This is the company address supplied for the site. It is not described as a visitor office or public reception venue.
              </p>
            </div>
          </div>

          {/* Section 2: Strict Scope Boundaries */}
          <div className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-8 sm:p-10 space-y-6 shadow-soft">
            <div className="flex items-center gap-2 text-xs font-mono text-[#A84B29] uppercase tracking-wider">
              <Scale className="w-4 h-4" />
              <span>02 / Scope Demarcations</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#161311]">
              Operational &amp; Creative Boundaries
            </h2>
            <p className="text-sm text-[#5A524A] leading-relaxed">
              The following operational boundaries apply across all proposals, creative briefs, specifications, and client conversations:
            </p>

            <ul className="space-y-3 text-xs sm:text-sm text-[#4A423B]">
              <li className="p-3 rounded-xl bg-white border border-[#E5DDD0] flex items-start gap-2.5">
                <span className="text-[#A84B29] font-bold">•</span>
                <span>
                  <strong>Strategy &amp; Messaging:</strong> Distinct from technical implementation or marketing execution.
                </span>
              </li>
              <li className="p-3 rounded-xl bg-white border border-[#E5DDD0] flex items-start gap-2.5">
                <span className="text-[#A84B29] font-bold">•</span>
                <span>
                  <strong>Visual Identity &amp; Guidelines:</strong> Does not automatically include every possible application, trademark registration, or packaging engineering.
                </span>
              </li>
              <li className="p-3 rounded-xl bg-white border border-[#E5DDD0] flex items-start gap-2.5">
                <span className="text-[#A84B29] font-bold">•</span>
                <span>
                  <strong>Campaign Creative &amp; Templates:</strong> Does not imply media buying, advertising account management, or paid ad placements.
                </span>
              </li>
              <li className="p-3 rounded-xl bg-white border border-[#E5DDD0] flex items-start gap-2.5">
                <span className="text-[#A84B29] font-bold">•</span>
                <span>
                  <strong>Production Coordination:</strong> Content planning, shot lists, and editorial direction do not include physical crew provision, studio leases, or equipment rentals.
                </span>
              </li>
              <li className="p-3 rounded-xl bg-white border border-[#E5DDD0] flex items-start gap-2.5">
                <span className="text-[#A84B29] font-bold">•</span>
                <span>
                  <strong>Sales &amp; Commercial Assets:</strong> Presentations and one-pagers provide narrative clarity; they do not guarantee sales quotas, conversions, or revenues.
                </span>
              </li>
              <li className="p-3 rounded-xl bg-white border border-[#E5DDD0] flex items-start gap-2.5">
                <span className="text-[#A84B29] font-bold">•</span>
                <span>
                  <strong>Landing-Page Art Direction:</strong> Art direction blueprints and responsive layout specifications are separate from software engineering. Software is not coded or deployed in this scope.
                </span>
              </li>
              <li className="p-3 rounded-xl bg-white border border-[#E5DDD0] flex items-start gap-2.5">
                <span className="text-[#A84B29] font-bold">•</span>
                <span>
                  <strong>Launch &amp; Experience Creative:</strong> Creative concepts and milestone sequences do not include physical event production. Venue booking, physical crews, audio/visual rigging, catering, and on-site event execution are not included unless a later agreement explicitly adds them.
                </span>
              </li>
              <li className="p-3 rounded-xl bg-white border border-[#E5DDD0] flex items-start gap-2.5">
                <span className="text-[#A84B29] font-bold">•</span>
                <span>
                  <strong>Commercial Guarantees:</strong> Sable explicitly does not promise, warrant, or guarantee sales, revenue increases, conversion rates, or physical attendance figures.
                </span>
              </li>
            </ul>
          </div>

          {/* Section 3: Privacy & Data Handling */}
          <div className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-8 sm:p-10 space-y-6 shadow-soft">
            <div className="flex items-center gap-2 text-xs font-mono text-[#A84B29] uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>03 / Data Notice</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#161311]">
              Privacy &amp; Inbound Inquiries
            </h2>
            <div className="text-sm text-[#5A524A] space-y-4 leading-relaxed">
              <p>
                <strong>Confidential Information:</strong> Inquirers are explicitly requested not to send unreleased financial models, proprietary source code, or unredacted customer lists via unsolicited preliminary briefs.
              </p>
              <p>
                <strong>Dispatch Protocol:</strong> Inbound project briefs are dispatched via user-initiated client email (<span className="font-mono text-xs font-semibold text-[#A84B29]">mailto:</span>) directly into professional correspondence. Nothing is logged to an untracked third-party marketing datastore.
              </p>
              <p>
                <strong>Configurable Placeholders:</strong> Specific privacy officer designations, regulatory certifications, and statutory data retention schedules are determined based on jurisdiction-specific agreements entered into with contracted clients.
              </p>
            </div>
          </div>

          {/* Bottom Back Link */}
          <div className="text-center pt-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#A84B29] hover:underline"
            >
              <span>Return to Sable Homepage</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
