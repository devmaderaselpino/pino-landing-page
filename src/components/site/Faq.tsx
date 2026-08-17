import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "./data";

export function Faq() {
  return (
    <section id="faq" className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div className="reveal">
          <p className="section-label">Preguntas frecuentes</p>
          <h2 className="mt-4 text-3xl sm:text-4xl">Resolvemos tus dudas</h2>
          <p className="mt-4 text-muted-foreground">
            Si necesitas más información, con gusto te atendemos por teléfono o WhatsApp.
          </p>
        </div>

        <Accordion type="single" collapsible className="reveal w-full">
          {faqs.map((faq) => (
            <AccordionItem key={faq.q} value={faq.q} className="border-b border-border">
              <AccordionTrigger className="py-5 text-left font-display text-base text-foreground hover:no-underline sm:text-lg">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
