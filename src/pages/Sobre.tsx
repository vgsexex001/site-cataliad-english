import { motion } from "framer-motion";
import { Target, Rocket, Heart, Users } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/Container";
import { SectionTitle } from "@/components/SectionTitle";
import { GlowButton } from "@/components/GlowButton";

const values = [
  {
    icon: Target,
    title: "Results Focus",
    description: "We don't sell hours worked. We sell measurable and sustainable growth.",
  },
  {
    icon: Rocket,
    title: "Constant Innovation",
    description: "Always testing new technologies, platforms and strategies to keep you ahead.",
  },
  {
    icon: Heart,
    title: "Total Transparency",
    description: "Full access to all metrics, campaigns and investments. No black box.",
  },
  {
    icon: Users,
    title: "Real Partnership",
    description: "Your success is our success. We grow together with a performance model.",
  },
];

const SobrePage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="py-20">
        <Container>
          <SectionTitle
            subtitle="Meet the agency that combines performance marketing and artificial intelligence"
          >
            About Cataliad
          </SectionTitle>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-20"
          >
            <h2 className="font-display font-bold text-3xl mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Democratize access to high-level performance marketing strategies,
              combined with artificial intelligence, so companies of all sizes
              can grow predictably and sustainably.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe every company deserves to sell every day, 
              paying only for results generated. That's why we created a business model
              where our success is directly linked to yours.
            </p>
          </motion.div>

          {/* Values */}
          <div className="mb-20">
            <h2 className="font-display font-bold text-3xl mb-12 text-center">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glassmorphism p-6 rounded-lg hover:border-neon hover:glow-neon transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-lg bg-gradient-neon flex items-center justify-center mb-4">
                    <value.icon className="text-background" size={28} />
                  </div>
                  <h3 className="font-display font-semibold text-xl mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Differentials */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glassmorphism p-12 rounded-lg text-center"
          >
            <h2 className="font-display font-bold text-3xl mb-6">
              Why Cataliad?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <div className="text-4xl font-display font-bold text-primary mb-2">
                  $50M+
                </div>
                <p className="text-muted-foreground">In revenue generated for clients</p>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-primary mb-2">
                  120+
                </div>
                <p className="text-muted-foreground">Active clients growing every day</p>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-primary mb-2">
                  4.8x
                </div>
                <p className="text-muted-foreground">Average ROAS of our clients</p>
              </div>
            </div>
            <GlowButton href="/contato" variant="primary" pulse>
              Let's grow together?
            </GlowButton>
          </motion.div>
        </Container>
      </section>

      <Footer />
    </div>
  );
};

export default SobrePage;
