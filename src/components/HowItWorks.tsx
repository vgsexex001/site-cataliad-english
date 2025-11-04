import { motion } from "framer-motion";
import { Search, Lightbulb, Rocket, TrendingUp } from "lucide-react";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";

const steps = [
  {
    icon: Search,
    title: "Diagnosis",
    description: "We analyze your business, market and growth opportunities.",
  },
  {
    icon: Lightbulb,
    title: "Strategy",
    description: "We create a customized plan focused on measurable results.",
  },
  {
    icon: Rocket,
    title: "Execution",
    description: "We implement campaigns, automations and continuous optimizations.",
  },
  {
    icon: TrendingUp,
    title: "Scale",
    description: "We increase investment as results prove consistent.",
  },
];

export const HowItWorks = () => {
  return (
    <section className="py-20">
      <Container>
        <SectionTitle
          subtitle="A tested and validated process to grow with predictability"
        >
          How It Works
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glassmorphism p-6 rounded-lg hover:border-neon hover:glow-neon transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-lg bg-gradient-neon flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <step.icon className="text-background" size={28} />
              </div>
              <h3 className="font-display font-semibold text-xl mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
