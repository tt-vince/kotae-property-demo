"use client";

import { faqs } from "@/dummy/faq";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQSection() {
  return (
    <section className="py-20 md:py-24 bg-surface-container-high/50">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-headline font-bold text-on-surface">
            Curious about the concierge?
          </h2>
          <p className="text-on-surface-variant">
            Everything you need to know about our premium rental experience.
          </p>
        </div>

        {/* Accordion — base-ui API: openMultiple=false for single-open behavior */}
        <Accordion multiple={false} className="space-y-3">
          {faqs.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className="bg-surface-container-lowest rounded-lg overflow-hidden border-none px-0 data-[open]:bg-surface-container-low transition-colors duration-200"
            >
              <AccordionTrigger className="flex justify-between items-center px-8 py-6 cursor-pointer font-headline text-lg font-bold text-on-surface hover:no-underline w-full text-left">
                <span>{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-8 text-on-surface-variant leading-relaxed text-base">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
