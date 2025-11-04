import { motion } from "framer-motion";
import { Container } from "./Container";
import { 
  Facebook, 
  Chrome, 
  Linkedin, 
  Music, 
  Youtube, 
  MessageCircle 
} from "lucide-react";
import brands from "@/content/brands.json";

const iconMap: Record<string, any> = {
  Meta: Facebook,
  Google: Chrome,
  Linkedin,
  Music,
  Youtube,
  MessageCircle,
};

export const TrustBar = () => {
  const doubledBrands = [...brands, ...brands];

  return (
    <section id="trust-bar" className="py-12 border-y border-border bg-card/50">
      <Container>
        <p className="text-center text-sm text-muted-foreground mb-8 font-display">
          PARTNERS AND PLATFORMS WE USE
        </p>
        
        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-12 items-center"
            animate={{
              x: [0, -50 * brands.length],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {doubledBrands.map((brand, index) => {
              const Icon = iconMap[brand.logo];
              return (
                <div
                  key={`${brand.name}-${index}`}
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors whitespace-nowrap"
                >
                  <Icon size={24} />
                  <span className="font-display font-semibold">{brand.name}</span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
