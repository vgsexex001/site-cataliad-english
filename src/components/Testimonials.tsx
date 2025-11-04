import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";
import testimonials from "@/content/testimonials.json";

export const Testimonials = () => {
  return (
    <section className="py-20">
      <Container>
        <SectionTitle
          subtitle="What our clients say about working with us"
        >
          Testimonials
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glassmorphism p-6 rounded-lg hover:border-neon transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-neon flex items-center justify-center font-display font-bold text-background">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-display font-semibold">{testimonial.name}</h4>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role} • {testimonial.company}
                  </p>
                </div>
              </div>

              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={14} className="fill-primary text-primary" />
                ))}
              </div>

              <p className="text-sm text-muted-foreground">"{testimonial.text}"</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
