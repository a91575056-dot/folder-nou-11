"use client";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/lib/site-data";

export function FaqSection() {
  return (
    <section id="faq" className="relative py-24">
      <div className="container space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Everything you need before your arrival"
            description="If you need anything beyond these details, our guest team is available daily to help plan your stay."
            align="center"
          />
        </Reveal>

        <Reveal delay={0.1} className="mx-auto max-w-4xl">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`item-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

