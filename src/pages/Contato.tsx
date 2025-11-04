import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/Container";
import { SectionTitle } from "@/components/SectionTitle";
import { LeadForm } from "@/components/LeadForm";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "contato@cataliad.com",
    link: "mailto:contato@cataliad.com",
  },
  {
    icon: Phone,
    label: "WhatsApp",
    value: "+55 (11) 99999-9999",
    link: "tel:+5511999999999",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "São Paulo, SP - Brazil",
    link: null,
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon - Fri: 9am to 6pm",
    link: null,
  },
];

const ContatoPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="py-20">
        <Container>
          <SectionTitle
            subtitle="Get in touch and receive a free diagnosis of your business"
          >
            Contact Us
          </SectionTitle>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="font-display font-bold text-2xl mb-6">
                Contact Information
              </h3>
              <p className="text-muted-foreground mb-8">
                We're ready to help your business grow. 
                Get in touch through any of the channels below.
              </p>

              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-start gap-4 glassmorphism p-4 rounded-lg hover:border-neon transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <info.icon className="text-primary" size={20} />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">
                        {info.label}
                      </div>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="font-display font-semibold hover:text-primary transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <div className="font-display font-semibold">
                          {info.value}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 glassmorphism p-6 rounded-lg">
                <h4 className="font-display font-semibold mb-3">
                  Quick Response
                </h4>
                <p className="text-sm text-muted-foreground">
                  We respond to all contacts within 24 business hours. 
                  For urgent cases, use our WhatsApp for priority support.
                </p>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="font-display font-bold text-2xl mb-6">
                Request a Free Diagnosis
              </h3>
              <LeadForm />
            </motion.div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
};

export default ContatoPage;
