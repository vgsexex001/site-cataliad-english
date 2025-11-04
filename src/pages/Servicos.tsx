import { motion } from "framer-motion";
import { ShoppingCart, Users, Video, Bot, Cpu, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/Container";
import { SectionTitle } from "@/components/SectionTitle";
import { GlowButton } from "@/components/GlowButton";
import services from "@/content/services.json";

const iconMap: Record<string, any> = {
  ShoppingCart,
  Users,
  Cpu,
  Video,
  Bot,
};

const ServicosPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="py-20">
        <Container>
          <SectionTitle
            subtitle="Complete performance marketing solutions with guaranteed results"
          >
            Our Services
          </SectionTitle>

          <div className="space-y-16">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon];
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-8 items-center`}
                >
                  {/* Icon side */}
                  <div className="flex-1 flex justify-center">
                    <div className="w-40 h-40 rounded-2xl bg-gradient-neon flex items-center justify-center glow-neon-lg">
                      <Icon className="text-background" size={80} />
                    </div>
                  </div>

                  {/* Content side */}
                  <div className="flex-1">
                    <h2 className="font-display font-bold text-3xl mb-3">
                      {service.title}
                    </h2>
                    <p className="text-lg text-muted-foreground mb-6">
                      {service.description}
                    </p>

                    <ul className="space-y-3 mb-6">
                      {service.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="text-primary" size={14} />
                          </div>
                          <span className="text-muted-foreground">{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <GlowButton href="/contato" variant="primary">
                      Talk to an expert
                    </GlowButton>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Process section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-20 glassmorphism p-8 rounded-lg"
          >
            <h2 className="font-display font-bold text-2xl mb-6 text-center">
              How We Work
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: "01", title: "Diagnosis", desc: "Deep analysis of your business" },
                { step: "02", title: "Strategy", desc: "Customized growth plan" },
                { step: "03", title: "Execution", desc: "Implementation and optimization" },
                { step: "04", title: "Scale", desc: "Sustainable growth" },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="text-4xl font-display font-bold text-primary/30 mb-2">
                    {item.step}
                  </div>
                  <h3 className="font-display font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      <Footer />
    </div>
  );
};

export default ServicosPage;
