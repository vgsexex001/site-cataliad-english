import { motion } from "framer-motion";
import { ShoppingCart, Users, Video, Bot, Cpu } from "lucide-react";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";
import { GlowButton } from "./GlowButton";
import services from "@/content/services.json";

const iconMap: Record<string, any> = {
  ShoppingCart,
  Users,
  Cpu,
  Video,
  Bot,
};

export const Services = () => {
  return (
    <section className="py-20">
      <Container>
        <SectionTitle
          subtitle="Complete solutions to accelerate your growth"
        >
          Our Services
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glassmorphism p-8 rounded-lg hover:border-neon hover:glow-neon transition-all duration-300 group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Icon className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-xl mb-2">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {service.description}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2 mb-6">
                  {service.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="text-primary mt-1">✓</span>
                      <span className="text-muted-foreground">{bullet}</span>
                    </li>
                  ))}
                </ul>

                <GlowButton href="/servicos" variant="secondary" className="w-full">
                  See details
                </GlowButton>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
