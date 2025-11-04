import { motion } from "framer-motion";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/Container";
import { SectionTitle } from "@/components/SectionTitle";
import cases from "@/content/cases.json";

const niches = ["All", "Fashion", "Technology", "Health", "Education"];

const CasesPage = () => {
  const [selectedNiche, setSelectedNiche] = useState("All");

  const filteredCases = selectedNiche === "All" 
    ? cases 
    : cases.filter(c => c.niche === selectedNiche);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="py-20">
        <Container>
          <SectionTitle
            subtitle="Real results from clients who scale every day"
          >
            Success Cases
          </SectionTitle>

          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {niches.map((niche) => (
              <button
                key={niche}
                onClick={() => setSelectedNiche(niche)}
                className={`px-6 py-2 rounded-lg font-display font-semibold transition-all duration-300 ${
                  selectedNiche === niche
                    ? "bg-primary text-primary-foreground glow-neon"
                    : "glassmorphism hover:border-neon"
                }`}
              >
                {niche}
              </button>
            ))}
          </div>

          {/* Cases grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredCases.map((caseItem, index) => (
              <motion.div
                key={caseItem.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glassmorphism p-6 rounded-lg hover:border-neon hover:glow-neon transition-all duration-300"
              >
                <div className="mb-4">
                  <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3">
                    {caseItem.niche}
                  </div>
                  <h3 className="font-display font-semibold text-2xl mb-2">
                    {caseItem.client}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    <strong>Objective:</strong> {caseItem.objective}
                  </p>
                </div>

                <div className="mb-4">
                  <h4 className="font-display font-semibold text-sm mb-2">
                    What we did:
                  </h4>
                  <ul className="space-y-1">
                    {caseItem.actions.map((action, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-primary mt-1">→</span>
                        {action}
                      </li>
                    ))}
                  </ul>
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
        </Container>
      </section>

      <Footer />
    </div>
  );
};

export default CasesPage;
