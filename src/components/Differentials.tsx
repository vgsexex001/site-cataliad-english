import { motion } from "framer-motion";
import { Bot, BarChart3, Target, Zap } from "lucide-react";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";

const differentials = [
  {
    icon: Bot,
    title: "AI Applied to Ads",
    description: "Proprietary algorithms that optimize campaigns 24/7 and make decisions based on real data.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Dashboards",
    description: "24/7 access to all important metrics. Total transparency on where your money is being invested.",
  },
  {
    icon: Target,
    title: "Pay Only When You Sell",
    description: "Performance model that aligns our success with yours. The more you sell, the more we earn together.",
  },
  {
    icon: Zap,
    title: "Continuous Optimization",
    description: "Constant A/B testing, competitor analysis and daily adjustments to maximize your results.",
  },
];

export const Differentials = () => {
  return (
    <section className="py-20">
      <Container>
        <SectionTitle
          subtitle="What makes us different from other agencies"
        >
          Our Differentiators
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {differentials.map((diff, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex gap-4 glassmorphism p-6 rounded-lg hover:border-neon hover:glow-neon transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <diff.icon className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg mb-2">
                  {diff.title}
                </h3>
                <p className="text-sm text-muted-foreground">{diff.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
