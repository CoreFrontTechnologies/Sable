import React from "react";
import Link from "next/link";
import { servicesData } from "@/data/services";
import { companyInfo } from "@/data/company";

export default function Footer() {
  return (
    <footer className="bg-[#141210] text-[#E5DCD1] border-t border-[#292420]">
      {/* Top Scope Banner */}
      <div className="border-b border-[#292420] bg-[#1A1715]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-xs text-[#9E9284] text-center sm:text-left leading-relaxed">
            <span className="font-semibold text-[#D6CAB8]">Operational Scope:</span>{" "}
            Creative direction is separate from engineering implementation. Event strategy and creative stay separate from physical event production, which is not offered unless a later agreement says so. No claims of guaranteed revenue or conversion.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block group">
              <span className="font-editorial text-3xl sm:text-4xl text-[#F5EFE6] tracking-tight group-hover:text-[#D97750] transition-colors">
                Sable
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#A84B29] ml-1.5 inline-block" />
            </Link>
            <p className="text-sm text-[#A89D8F] max-w-sm leading-relaxed">
              A brand and a launch the next person can carry. Sable helps teams establish one approved story and create the strategic and creative materials that allow that story to be applied consistently.
            </p>
            <div className="pt-2 text-xs text-[#7F7467] space-y-1">
              <p>{companyInfo.legalOperator}</p>
              <p>
                {companyInfo.address.line1}, {companyInfo.address.line2}, {companyInfo.address.city}, {companyInfo.address.state} {companyInfo.address.postalCode}, {companyInfo.address.country}
              </p>
              <p className="italic text-[#685F55]">{companyInfo.address.note}</p>
            </div>
          </div>

          {/* Services Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#A89D8F]">
              Services
            </h4>
            <ul className="space-y-2 text-sm">
              {servicesData.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-[#C8BEB0] hover:text-[#E8B9A7] transition-colors"
                  >
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/services"
                  className="text-xs text-[#A84B29] hover:underline"
                >
                  All Services Overview →
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#A89D8F]">
              Practice
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/industries"
                  className="text-[#C8BEB0] hover:text-[#E8B9A7] transition-colors"
                >
                  Industries & Use Cases
                </Link>
              </li>
              <li>
                <Link
                  href="/approach"
                  className="text-[#C8BEB0] hover:text-[#E8B9A7] transition-colors"
                >
                  Our Approach
                </Link>
              </li>
              <li>
                <Link
                  href="/work"
                  className="text-[#C8BEB0] hover:text-[#E8B9A7] transition-colors"
                >
                  Work (Illustrative Scenario)
                </Link>
              </li>
              <li>
                <Link
                  href="/insights"
                  className="text-[#C8BEB0] hover:text-[#E8B9A7] transition-colors"
                >
                  Insights & Notes
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[#C8BEB0] hover:text-[#E8B9A7] transition-colors"
                >
                  About Sable
                </Link>
              </li>
              <li>
                <Link
                  href="/faqs"
                  className="text-[#C8BEB0] hover:text-[#E8B9A7] transition-colors"
                >
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Governance */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#A89D8F]">
              Initiate & Legal
            </h4>
            <div className="space-y-3">
              <Link
                href="/contact"
                className="inline-block bg-[#A84B29] hover:bg-[#8E3D20] text-white text-xs font-medium px-4 py-2 rounded-full transition-colors"
              >
                Shape a brand or launch
              </Link>
              <ul className="space-y-2 text-sm pt-2">
                <li>
                  <Link
                    href="/privacy-and-legal"
                    className="text-[#C8BEB0] hover:text-[#E8B9A7] transition-colors"
                  >
                    Privacy & Legal Notice
                  </Link>
                </li>
              </ul>
              <div className="text-xs text-[#7F7467] pt-2">
                <p>Public domain unconfirmed.</p>
                <p>No client logos or testimonials published.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[#292420] flex flex-col sm:flex-row items-center justify-between text-xs text-[#7F7467] gap-4">
          <p>© {new Date().getFullYear()} Sable. A brand of Nxtfluencez LLC.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-and-legal" className="hover:text-[#C8BEB0]">
              Operational Boundaries & Legal
            </Link>
            <Link href="/contact" className="hover:text-[#C8BEB0]">
              Inquiries
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
