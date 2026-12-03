"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What is your delivery process?",
    answer:
      "We offer complimentary white-glove delivery on all orders above ₹15,000. Our team delivers your furniture to the room of your choice, unpacks it, and assembles it on site. Delivery typically takes 5 to 14 business days.",
  },
  {
    question: "Do you offer assembly services?",
    answer:
      "White-glove delivery includes complete assembly in your desired room. Our trained crew handles unpacking, placement, and removal of all packaging materials.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We offer a 30-day return window. Contact our team to schedule a pickup; items must be in original condition. Refunds are processed within 5 to 7 business days after inspection.",
  },
  {
    question: "How long is the warranty coverage?",
    answer:
      "Every SS Furniture piece carries a 10-year manufacturer warranty covering structural joinery, frames, and material defects under normal residential use.",
  },
  {
    question: "Can I customize upholstery or dimensions?",
    answer:
      "Yes. Custom fabric, leather grades, and select wood finishes are available across most sofas, dining tables, and chairs through our Vijayawada design consultants.",
  },
  {
    question: "How do I care for leather and solid wood?",
    answer:
      "Leather pieces should be conditioned every 6 to 12 months. Wood surfaces should be dusted with a dry cloth and kept away from prolonged direct sunlight. Detailed care notes ship with each order.",
  },
  {
    question: "Where is your showroom located?",
    answer:
      "Visit our flagship showroom on MG Road, near Benz Circle, Vijayawada, Andhra Pradesh. You can also book a private consultation through our contact page.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept UPI, major credit and debit cards, net banking, and EMI options on eligible orders.",
  },
];

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

function FAQAccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
  index,
}: FAQItemProps) {
  return (
    <div className="border-b border-[var(--border)] last:border-0">
      <button
        onClick={onToggle}
        className="w-full py-5 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg"
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${index}`}
        id={`faq-question-${index}`}
      >
        <span className="text-base font-medium text-[var(--ink)] pr-8">
          {question}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[var(--ink-muted)] shrink-0 transition-transform duration-150 ${
            isOpen ? "rotate-180" : ""
          }`}
          strokeWidth={1.5}
        />
      </button>

      {isOpen && (
        <div
          id={`faq-answer-${index}`}
          role="region"
          aria-labelledby={`faq-question-${index}`}
        >
          <p className="pb-5 text-sm text-[var(--ink-secondary)] leading-relaxed">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 px-6 lg:px-8 bg-[var(--bg)]">
      <div className="max-w-3xl mx-auto">
        <div className="mb-10">
          <p className="text-xs font-medium text-[var(--accent)] mb-2">FAQ</p>
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-[var(--ink)] leading-[1.15] mb-3">
            Common questions
          </h2>
          <p className="text-sm text-[var(--ink-secondary)]">
            Delivery, assembly, warranty, and showroom appointments.
          </p>
        </div>

        <div className="bg-[var(--surface)] rounded-2xl px-6 border border-[var(--border)]">
          {faqs.map((faq, index) => (
            <FAQAccordionItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
