import React from "react";
import Link from "next/link";
import { ArrowRight, HelpCircle } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import AccordionList from "@/components/Accordion";
import CallToAction from "@/components/CallToAction";
import { faqsData } from "@/data/faqs";

export const metadata = {
  title: "Frequently Asked Questions",
  description:
    "Direct answers regarding Sable's capabilities, operational boundaries, legal operator, and how to initiate a project.",
};

export default function FAQsPage() {
  return (
    <div className="bg-[#FBF8F1] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs items={[{ label: "FAQs" }]} />
      </div>

      {/* Hero Header */}
      <section className="py-12 lg:py-20 border-b border-[#EAE2D5] bg-grid-lines">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A84B29]">
              Common Inquiries
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl text-[#161311] leading-tight">
              Frequently Asked Questions
            </h1>
            <p className="text-base sm:text-lg text-[#5A524A] leading-relaxed">
              Clear, transparent answers regarding our scope, operating boundaries, and engagement policies.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FCFAF6] border border-[#DDD3C2] rounded-3xl p-8 sm:p-12 shadow-soft">
            <AccordionList items={faqsData} />
          </div>

          <div className="mt-12 text-center text-xs text-[#7F7466]">
            Have a project question not answered above?{" "}
            <Link href="/contact" className="text-[#A84B29] font-medium hover:underline">
              Submit your inquiry brief →
            </Link>
          </div>
        </div>
      </section>

      <CallToAction />
    </div>
  );
}
