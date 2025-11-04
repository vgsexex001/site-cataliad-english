import { Link } from "react-router-dom";
import { Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { Container } from "./Container";
import cataliadLogo from "@/assets/cataliad-logo.jpg";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border mt-20">
      <Container>
        <div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div className="md:col-span-2">
            <img src={cataliadLogo} alt="Cataliad" className="h-8 w-auto mb-4" />
            <p className="text-muted-foreground text-sm max-w-md">
              Performance and AI to scale your business every day. 
              Pay only when you sell.
            </p>
            <div className="mt-6 text-muted-foreground text-sm">
              <p className="font-semibold text-foreground mb-1">Domo Business</p>
              <p>Rua José Versolato 101, Bloco A sala 41</p>
              <p>São Bernardo do Campo</p>
            </div>
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="mailto:contato@cataliad.com" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail size={20} />
              </a>
              <a href="tel:+5511999999999" className="text-muted-foreground hover:text-primary transition-colors">
                <Phone size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/cases" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Cases
                </Link>
              </li>
              <li>
                <Link to="/servicos" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-display font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/termos" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link to="/politica" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border py-6 text-center text-sm text-muted-foreground">
          <p>© {currentYear} Cataliad. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
};
