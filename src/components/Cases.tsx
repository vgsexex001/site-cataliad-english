import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";
import { GlowButton } from "./GlowButton";
import cases from "@/content/cases.json";

export const Cases = () => {
  // Show only first 3 cases on home page
  const displayedCases = cases.slice(0, 3);

  return (
    <section id="cases" className="py-20 bg-card/30">
      <Container>
        <SectionTitle
          subtitle="Real results from clients who scale every day"
        >
          Success Cases
        </SectionTitle>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {displayedCases.map((caseItem, index) => (
            <motion.div
              key={caseItem.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glassmorphism p-6 rounded-lg hover:border-neon hover:glow-neon transition-all duration-300"
            >
              <div className="mb-4">
                <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3">
                  {caseItem.niche}
                </div>
                <h3 className="font-display font-semibold text-xl mb-2">
                  {caseItem.client}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {caseItem.objective}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                {caseItem.metrics.map((metric, i) => (
                  <div
                    key={i}
                    className={`text-center p-3 rounded-lg ${
                      metric.highlight ? "bg-primary/10 border border-primary/20" : "bg-muted/30"
                    }`}
                  >
                    <div className={`font-display font-bold text-lg ${
                      metric.highlight ? "text-primary" : "text-foreground"
                    }`}>
                      {metric.value}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              <blockquote className="text-sm text-muted-foreground italic border-l-2 border-primary pl-4">
                "{caseItem.testimonial}"
              </blockquote>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <GlowButton href="/cases" variant="secondary">
            See all cases <ArrowRight className="ml-2" size={18} />
          </GlowButton>
        </div>
      </Container>
    </section>
  );
};
