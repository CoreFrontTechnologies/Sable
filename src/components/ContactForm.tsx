"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Info, Mail } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    businessEmail: "",
    companyName: "",
    role: "",
    projectType: "Brand Strategy & Positioning",
    clarifyOrLaunch: "",
    targetAudience: "",
    coreMessage: "",
    approver: "",
    deliverablesNeeded: "",
    disciplines: [] as string[],
    additionalContext: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isMailtoLaunched, setIsMailtoLaunched] = useState(false);

  const disciplineOptions = [
    "Brand Strategy & Messaging",
    "Visual Identity & Guidelines",
    "Campaign Creative & Design Systems",
    "Photo & Video Coordination",
    "Sales & Narrative Assets",
    "Launch & Experience Creative",
  ];

  const handleCheckboxChange = (discipline: string) => {
    setFormData((prev) => {
      const exists = prev.disciplines.includes(discipline);
      if (exists) {
        return {
          ...prev,
          disciplines: prev.disciplines.filter((d) => d !== discipline),
        };
      } else {
        return {
          ...prev,
          disciplines: [...prev.disciplines, discipline],
        };
      }
    });
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = "Full name is required.";
    if (!formData.businessEmail.trim()) {
      errs.businessEmail = "Business email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.businessEmail)) {
      errs.businessEmail = "Please enter a valid business email.";
    }
    if (!formData.companyName.trim()) errs.companyName = "Company or brand name is required.";
    if (!formData.role.trim()) errs.role = "Role or position is required.";
    if (!formData.clarifyOrLaunch.trim()) {
      errs.clarifyOrLaunch = "Please describe what is being clarified or launched.";
    }
    if (!formData.approver.trim()) {
      errs.approver = "Please specify who approves the story (e.g., Founder, VP Marketing).";
    }
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage("Please resolve the required fields marked below.");
      return;
    }

    setErrors({});

    // Construct the structured mailto: URL as requested
    const subject = encodeURIComponent(
      `Sable Inquiry: ${formData.companyName} — ${formData.projectType}`
    );

    const bodyText = `SABLE PROJECT INQUIRY BRIEF
-----------------------------------------
Name: ${formData.fullName}
Email: ${formData.businessEmail}
Company: ${formData.companyName}
Role: ${formData.role}

Project Type: ${formData.projectType}
Disciplines Needed: ${formData.disciplines.join(", ") || "To be discussed"}

What is being clarified or launched:
${formData.clarifyOrLaunch}

Target Audience:
${formData.targetAudience || "Not specified"}

Core Message / Offer to communicate:
${formData.coreMessage || "To be defined in strategy phase"}

Story Approver:
${formData.approver}

Key Deliverables requested:
${formData.deliverablesNeeded || "Standard strategy and creative guidelines"}

Additional Context:
${formData.additionalContext || "None provided"}

-----------------------------------------
Operational Note: Confirmed that creative direction is separate from engineering implementation, and event creative is separate from physical event production.`;

    const mailtoUrl = `mailto:hello@sablestrategy.com?subject=${subject}&body=${encodeURIComponent(
      bodyText
    )}`;

    setIsMailtoLaunched(true);
    setStatusMessage(
      "Opening your email client with your pre-formatted project brief..."
    );

    // Launch mailto
    window.location.href = mailtoUrl;
  };

  return (
    <div className="bg-[#FCFAF6] border border-[#DDD3C3] rounded-3xl p-6 sm:p-10 shadow-soft max-w-3xl mx-auto">
      {/* Notice Banner */}
      <div className="mb-8 p-4 rounded-2xl bg-[#F4EDE2] border border-[#E3DACB] flex items-start gap-3">
        <Info className="w-5 h-5 text-[#A84B29] shrink-0 mt-0.5" />
        <div className="text-xs text-[#5C5349] leading-relaxed">
          <strong className="text-[#161311]">Important Operational & Privacy Notice:</strong>{" "}
          Do not send unreleased financials or customer lists. Submitting this form uses direct{" "}
          <span className="font-mono font-semibold text-[#A84B29]">mailto:</span> dispatch to format your brief directly in your email client. Nothing is saved to an untracked automated marketing bot.
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Row 1: Name & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#635A50] mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) =>
                setFormData({ ...formData, fullName: e.target.value })
              }
              placeholder="e.g. Elena Rostova"
              className={`w-full bg-[#FFFFFF] border rounded-xl px-4 py-2.5 text-sm text-[#161311] placeholder-[#A39788] focus:outline-hidden focus:ring-1 focus:ring-[#A84B29] ${
                errors.fullName ? "border-red-500 bg-red-50/20" : "border-[#DDD2C0]"
              }`}
            />
            {errors.fullName && (
              <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#635A50] mb-1.5">
              Business Email *
            </label>
            <input
              type="email"
              value={formData.businessEmail}
              onChange={(e) =>
                setFormData({ ...formData, businessEmail: e.target.value })
              }
              placeholder="elena@company.com"
              className={`w-full bg-[#FFFFFF] border rounded-xl px-4 py-2.5 text-sm text-[#161311] placeholder-[#A39788] focus:outline-hidden focus:ring-1 focus:ring-[#A84B29] ${
                errors.businessEmail ? "border-red-500 bg-red-50/20" : "border-[#DDD2C0]"
              }`}
            />
            {errors.businessEmail && (
              <p className="text-xs text-red-600 mt-1">{errors.businessEmail}</p>
            )}
          </div>
        </div>

        {/* Row 2: Company & Role */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#635A50] mb-1.5">
              Company or Brand Name *
            </label>
            <input
              type="text"
              value={formData.companyName}
              onChange={(e) =>
                setFormData({ ...formData, companyName: e.target.value })
              }
              placeholder="Company or project name"
              className={`w-full bg-[#FFFFFF] border rounded-xl px-4 py-2.5 text-sm text-[#161311] placeholder-[#A39788] focus:outline-hidden focus:ring-1 focus:ring-[#A84B29] ${
                errors.companyName ? "border-red-500 bg-red-50/20" : "border-[#DDD2C0]"
              }`}
            />
            {errors.companyName && (
              <p className="text-xs text-red-600 mt-1">{errors.companyName}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#635A50] mb-1.5">
              Role or Position *
            </label>
            <input
              type="text"
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
              placeholder="e.g. Founder, CMO, VP Marketing"
              className={`w-full bg-[#FFFFFF] border rounded-xl px-4 py-2.5 text-sm text-[#161311] placeholder-[#A39788] focus:outline-hidden focus:ring-1 focus:ring-[#A84B29] ${
                errors.role ? "border-red-500 bg-red-50/20" : "border-[#DDD2C0]"
              }`}
            />
            {errors.role && (
              <p className="text-xs text-red-600 mt-1">{errors.role}</p>
            )}
          </div>
        </div>

        {/* Row 3: Project Type */}
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#635A50] mb-1.5">
            Type of Project
          </label>
          <select
            value={formData.projectType}
            onChange={(e) =>
              setFormData({ ...formData, projectType: e.target.value })
            }
            className="w-full bg-[#FFFFFF] border border-[#DDD2C0] rounded-xl px-4 py-2.5 text-sm text-[#161311] focus:outline-hidden focus:ring-1 focus:ring-[#A84B29]"
          >
            <option value="Brand Strategy & Positioning">Brand Strategy & Positioning</option>
            <option value="Visual Identity & Guidelines">Visual Identity & Guidelines</option>
            <option value="Campaign Creative & Design Systems">Campaign Creative & Design Systems</option>
            <option value="Photo & Video Production Coordination">Photo & Video Production Coordination</option>
            <option value="Sales & Commercial Presentation Assets">Sales & Commercial Presentation Assets</option>
            <option value="Launch & Experience Creative Direction">Launch & Experience Creative Direction</option>
            <option value="Multi-Discipline Initiative">Multi-Discipline Initiative</option>
          </select>
        </div>

        {/* What is being clarified or launched */}
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#635A50] mb-1.5">
            What is being clarified or launched? *
          </label>
          <textarea
            rows={3}
            value={formData.clarifyOrLaunch}
            onChange={(e) =>
              setFormData({ ...formData, clarifyOrLaunch: e.target.value })
            }
            placeholder="Describe the product, practice, or milestone that requires strategic clarity."
            className={`w-full bg-[#FFFFFF] border rounded-xl px-4 py-2.5 text-sm text-[#161311] placeholder-[#A39788] focus:outline-hidden focus:ring-1 focus:ring-[#A84B29] ${
              errors.clarifyOrLaunch ? "border-red-500 bg-red-50/20" : "border-[#DDD2C0]"
            }`}
          />
          {errors.clarifyOrLaunch && (
            <p className="text-xs text-red-600 mt-1">{errors.clarifyOrLaunch}</p>
          )}
        </div>

        {/* Target Audience & Core Message */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#635A50] mb-1.5">
              Target Audience
            </label>
            <input
              type="text"
              value={formData.targetAudience}
              onChange={(e) =>
                setFormData({ ...formData, targetAudience: e.target.value })
              }
              placeholder="e.g. Enterprise CTOs, high-end consumers"
              className="w-full bg-[#FFFFFF] border border-[#DDD2C0] rounded-xl px-4 py-2.5 text-sm text-[#161311] placeholder-[#A39788] focus:outline-hidden focus:ring-1 focus:ring-[#A84B29]"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#635A50] mb-1.5">
              Who approves the story? *
            </label>
            <input
              type="text"
              value={formData.approver}
              onChange={(e) =>
                setFormData({ ...formData, approver: e.target.value })
              }
              placeholder="e.g. Founder, CEO, VP Marketing"
              className={`w-full bg-[#FFFFFF] border rounded-xl px-4 py-2.5 text-sm text-[#161311] placeholder-[#A39788] focus:outline-hidden focus:ring-1 focus:ring-[#A84B29] ${
                errors.approver ? "border-red-500 bg-red-50/20" : "border-[#DDD2C0]"
              }`}
            />
            {errors.approver && (
              <p className="text-xs text-red-600 mt-1">{errors.approver}</p>
            )}
          </div>
        </div>

        {/* Core disciplines needed */}
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#635A50] mb-2">
            Disciplines needed (select all that apply):
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {disciplineOptions.map((opt) => (
              <label
                key={opt}
                className="flex items-center gap-2.5 p-2.5 rounded-xl border border-[#E3DACB] bg-[#FFFFFF] hover:bg-[#F7F2E8] cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  checked={formData.disciplines.includes(opt)}
                  onChange={() => handleCheckboxChange(opt)}
                  className="rounded text-[#A84B29] focus:ring-[#A84B29] h-4 w-4 border-[#C9BEAE]"
                />
                <span className="text-xs text-[#2A2420] font-medium">{opt}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Deliverables needed & Additional context */}
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#635A50] mb-1.5">
            What deliverables are needed?
          </label>
          <input
            type="text"
            value={formData.deliverablesNeeded}
            onChange={(e) =>
              setFormData({ ...formData, deliverablesNeeded: e.target.value })
            }
            placeholder="e.g. Strategy memo, style guide, pitch deck, landing art direction"
            className="w-full bg-[#FFFFFF] border border-[#DDD2C0] rounded-xl px-4 py-2.5 text-sm text-[#161311] placeholder-[#A39788] focus:outline-hidden focus:ring-1 focus:ring-[#A84B29]"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#635A50] mb-1.5">
            Additional Context
          </label>
          <textarea
            rows={3}
            value={formData.additionalContext}
            onChange={(e) =>
              setFormData({ ...formData, additionalContext: e.target.value })
            }
            placeholder="Any timeline constraints, non-negotiable boundaries, or verified facts."
            className="w-full bg-[#FFFFFF] border border-[#DDD2C0] rounded-xl px-4 py-2.5 text-sm text-[#161311] placeholder-[#A39788] focus:outline-hidden focus:ring-1 focus:ring-[#A84B29]"
          />
        </div>

        {/* Status messages */}
        {statusMessage && (
          <div
            className={`p-4 rounded-xl flex items-center gap-3 text-xs ${
              isMailtoLaunched
                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                : "bg-amber-50 text-amber-800 border border-amber-200"
            }`}
          >
            {isMailtoLaunched ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            )}
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#A84B29] hover:bg-[#8E3D20] text-white text-sm font-medium px-8 py-3.5 rounded-full transition-colors shadow-soft"
          >
            <Mail className="w-4 h-4" />
            <span>Launch Email Brief (mailto:)</span>
          </button>

          <span className="text-xs text-[#7F7466] text-center sm:text-right">
            Pre-fills your mail client with verified brief fields.
          </span>
        </div>
      </form>
    </div>
  );
}
