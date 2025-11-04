import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface FormData {
  name: string;
  whatsapp: string;
  niche: string;
}

export const LeadForm = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    whatsapp: "",
    niche: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Validate
    if (formData.name.length < 2 || formData.name.length > 60) {
      toast({
        title: "Error",
        description: "Name must be between 2 and 60 characters",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    if (formData.whatsapp.length < 9 || formData.whatsapp.length > 20) {
      toast({
        title: "Error",
        description: "Invalid WhatsApp",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    if (formData.niche.length < 2 || formData.niche.length > 60) {
      toast({
        title: "Error",
        description: "Niche must be between 2 and 60 characters",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    // Simulate API call - in production, save to localStorage or backend
    setTimeout(() => {
      // Save to localStorage
      const leads = JSON.parse(localStorage.getItem("cataliad-leads") || "[]");
      leads.push({
        ...formData,
        timestamp: new Date().toISOString(),
      });
      localStorage.setItem("cataliad-leads", JSON.stringify(leads));

      toast({
        title: "Success! 🎉",
        description: "We'll contact you soon for your free diagnosis.",
      });

      setFormData({ name: "", whatsapp: "", niche: "" });
      setLoading(false);
    }, 1500);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      className="max-w-md mx-auto space-y-4"
    >
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-2">
          Full name
        </label>
        <input
          id="name"
          type="text"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-4 py-3 rounded-lg bg-muted border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="whatsapp" className="block text-sm font-medium mb-2">
          WhatsApp
        </label>
        <input
          id="whatsapp"
          type="tel"
          required
          value={formData.whatsapp}
          onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
          className="w-full px-4 py-3 rounded-lg bg-muted border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          placeholder="(11) 99999-9999"
        />
      </div>

      <div>
        <label htmlFor="niche" className="block text-sm font-medium mb-2">
          Your niche/segment
        </label>
        <input
          id="niche"
          type="text"
          required
          value={formData.niche}
          onChange={(e) => setFormData({ ...formData, niche: e.target.value })}
          className="w-full px-4 py-3 rounded-lg bg-muted border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          placeholder="Ex: E-commerce, SaaS, Clinic..."
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-primary text-primary-foreground px-6 py-4 rounded-lg font-display font-semibold hover:glow-neon-lg hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed animate-pulse-glow"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <Loader2 className="animate-spin" size={20} />
            Sending...
          </span>
        ) : (
          "Get free diagnosis"
        )}
      </button>

      <p className="text-xs text-center text-muted-foreground">
        By submitting, you agree to our{" "}
        <a href="/politica" className="text-primary hover:underline">
          Privacy Policy
        </a>
      </p>
    </motion.form>
  );
};
