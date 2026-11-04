"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface AccordionItemProps {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

export function AccordionItem({ id, question, answer, isOpen, onToggle }: AccordionItemProps) {
  return (
    <div className="border-b border-[#E3DACB] py-4 transition-colors">
      <button
        type="button"
        id={`faq-btn-${id}`}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${id}`}
        onClick={onToggle}
        className="w-full text-left flex items-center justify-between gap-4 py-2 text-[#161311] hover:text-[#A84B29] transition-colors focus:outline-hidden"
      >
        <span className="font-editorial text-lg sm:text-xl text-[#161311]">
          {question}
        </span>
        <span className={`w-8 h-8 rounded-full border border-[#DDD2C0] flex items-center justify-center shrink-0 bg-[#FCFAF6] transition-transform duration-200 ${isOpen ? "rotate-180 bg-[#EFE8DC]" : ""}`}>
          <ChevronDown className="w-4 h-4 text-[#5A524B]" />
        </span>
      </button>
      {isOpen && (
        <div
          id={`faq-panel-${id}`}
          role="region"
          aria-labelledby={`faq-btn-${id}`}
          className="pt-2 pb-4 text-sm sm:text-base text-[#5A524B] leading-relaxed pr-6"
        >
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default function AccordionList({ items }: { items: { id: string; question: string; answer: string }[] }) {
  const [openIds, setOpenIds] = useState<string[]>([items[0]?.id || ""]);

  const toggle = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="divide-y divide-transparent">
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          id={item.id}
          question={item.question}
          answer={item.answer}
          isOpen={openIds.includes(item.id)}
          onToggle={() => toggle(item.id)}
        />
      ))}
    </div>
  );
}
