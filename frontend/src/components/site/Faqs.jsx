import { SectionLabel, Reveal } from "./Reveal";
import { FAQS } from "../../data/content";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

export default function Faqs() {
  return (
    <section
      id="faqs"
      data-testid="faqs-section"
      className="relative bg-navy text-white py-24 md:py-32 overflow-hidden"
    >
      <div className="grain-overlay" />
      <div className="relative max-w-[1000px] mx-auto px-5 md:px-10">
        <div className="max-w-2xl mb-12">
          <SectionLabel dark>Frequently Asked Questions</SectionLabel>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.03] tracking-tight">
            Everything you need to{" "}
            <span className="gold-gradient-text italic">know.</span>
          </h2>
        </div>

        <Reveal>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                data-testid={`faq-item-${i}`}
                className="border-b border-white/10"
              >
                <AccordionTrigger className="text-left font-serif text-lg md:text-xl text-white hover:text-gold hover:no-underline py-6 [&>svg]:text-gold [&>svg]:h-5 [&>svg]:w-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-white/65 text-base leading-relaxed pb-6 pr-6">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
