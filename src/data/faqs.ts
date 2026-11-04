export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqsData: FAQItem[] = [
  {
    id: "faq-1",
    question: "What does Sable do?",
    answer: "Sable specializes in brand strategy and messaging, visual identity and guidelines, campaign creative and design systems, photo and video coordination, sales and narrative assets, and launch or experience creative. The site does not publish client logos or testimonials."
  },
  {
    id: "faq-2",
    question: "Do you build the product, the site, or the event?",
    answer: "No. Creative direction is separate from engineering implementation. Physical event production is not offered unless a later agreement says so. Art direction and a paper plan can still be scoped."
  },
  {
    id: "faq-3",
    question: "Will you design in the manner of another company?",
    answer: "No. Sable does not use unlicensed references to other companies' designs, and it does not promise revenue, conversion, or attendance."
  },
  {
    id: "faq-4",
    question: "Is there an unpaid audit or a fixed reply window?",
    answer: "No. Sable does not offer an unpaid audit, and it does not commit to answering inside a set number of hours. A first conversation is a conversation. A written plan happens only when both sides agree to that work."
  },
  {
    id: "faq-5",
    question: "Who is the legal operator?",
    answer: "Sable is a brand of Nxtfluencez LLC, a limited liability company registered in Delaware, United States. The company address is on this site and is not described as a visitor office."
  },
  {
    id: "faq-6",
    question: "How do I start?",
    answer: "Use the contact page to describe the brand, campaign, or launch and who must approve the story. The form uses mailto: direct client email composition or checks fields; nothing is delivered to an unmonitored automated bulk tracking inbox."
  }
];
