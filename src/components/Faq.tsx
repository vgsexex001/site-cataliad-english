import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";
import faq from "@/content/faq.json";

export const Faq = () => {
  return (
    <section className="py-20 bg-card/30">
      <Container>
        <SectionTitle
          subtitle="Get your questions answered about our services"
        >
          Frequently Asked Questions
        </SectionTitle>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faq.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="glassmorphism px-6 rounded-lg border-border"
              >
                <AccordionTrigger className="font-display font-semibold hover:text-primary">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </Container>
    </section>
  );
};
