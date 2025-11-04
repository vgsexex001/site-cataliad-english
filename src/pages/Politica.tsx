import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/Container";
import { SectionTitle } from "@/components/SectionTitle";

const PoliticaPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="py-20">
        <Container>
          <SectionTitle>
            Privacy Policy
          </SectionTitle>

          <div className="max-w-4xl mx-auto prose prose-invert">
            <div className="glassmorphism p-8 rounded-lg space-y-6">
              <p className="text-muted-foreground">
                Last updated: {new Date().toLocaleDateString('en-US')}
              </p>

              <div>
                <h2 className="font-display font-bold text-xl mb-3">1. Information We Collect</h2>
                <p className="text-muted-foreground mb-2">
                  We collect the following information:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                  <li>Identification data: name, email, phone, WhatsApp</li>
                  <li>Business information: company name, niche, revenue</li>
                  <li>Navigation data: cookies, IP, website behavior</li>
                  <li>Campaign metrics: when you become a client</li>
                </ul>
              </div>

              <div>
                <h2 className="font-display font-bold text-xl mb-3">2. How We Use Your Information</h2>
                <p className="text-muted-foreground mb-2">
                  Your data is used to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                  <li>Contact you to present our services</li>
                  <li>Send personalized commercial proposals</li>
                  <li>Provide contracted services with quality</li>
                  <li>Improve our communication and offers</li>
                  <li>Comply with legal and contractual obligations</li>
                </ul>
              </div>

              <div>
                <h2 className="font-display font-bold text-xl mb-3">3. Data Sharing</h2>
                <p className="text-muted-foreground">
                  We do not sell, rent, or share your personal data with third parties for marketing purposes. 
                  We may share information only with:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4 mt-2">
                  <li>Advertising platforms (Meta, Google) when necessary for service provision</li>
                  <li>CRM and automation tools we use internally</li>
                  <li>Legal authorities, when required by law</li>
                </ul>
              </div>

              <div>
                <h2 className="font-display font-bold text-xl mb-3">4. Data Security</h2>
                <p className="text-muted-foreground">
                  We implement technical and organizational security measures to protect your data, 
                  including encryption, restricted access control, and regular backups. However, no 
                  system is 100% secure and we cannot guarantee absolute security.
                </p>
              </div>

              <div>
                <h2 className="font-display font-bold text-xl mb-3">5. Your Rights (GDPR/LGPD)</h2>
                <p className="text-muted-foreground mb-2">
                  According to the General Data Protection Law, you have the right to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                  <li>Confirm the existence of processing of your data</li>
                  <li>Access your personal data</li>
                  <li>Correct incomplete, inaccurate, or outdated data</li>
                  <li>Request anonymization, blocking, or deletion of data</li>
                  <li>Revoke consent at any time</li>
                </ul>
              </div>

              <div>
                <h2 className="font-display font-bold text-xl mb-3">6. Cookies</h2>
                <p className="text-muted-foreground">
                  We use cookies to improve your browsing experience, analyze website traffic, 
                  and personalize content. You can configure your browser to refuse cookies, but this 
                  may limit some website functionalities.
                </p>
              </div>

              <div>
                <h2 className="font-display font-bold text-xl mb-3">7. Data Retention</h2>
                <p className="text-muted-foreground">
                  We retain your personal data only for as long as necessary to fulfill the purposes 
                  described in this policy, unless a longer retention period is required by law.
                </p>
              </div>

              <div>
                <h2 className="font-display font-bold text-xl mb-3">8. Changes to This Policy</h2>
                <p className="text-muted-foreground">
                  We may update this policy periodically. Significant changes will be communicated 
                  through the registered email or a notice on the website.
                </p>
              </div>

              <div>
                <h2 className="font-display font-bold text-xl mb-3">9. Data Protection Officer (DPO) Contact</h2>
                <p className="text-muted-foreground">
                  To exercise your rights or clarify questions about the processing of your data, 
                  contact our Data Protection Officer:
                </p>
                <div className="mt-3 p-4 border border-primary/20 bg-primary/5 rounded">
                  <p className="text-sm text-muted-foreground">
                    Email: <a href="mailto:privacidade@cataliad.com" className="text-primary hover:underline">privacidade@cataliad.com</a>
                  </p>
                </div>
              </div>

              <div className="mt-8 p-4 border-l-4 border-primary bg-primary/5 rounded">
                <p className="text-sm text-muted-foreground">
                  This policy is in compliance with the General Data Protection Law (Law No. 13.709/2018).
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
};

export default PoliticaPage;
