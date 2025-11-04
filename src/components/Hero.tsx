import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Container } from "./Container";
import { GlowButton } from "./GlowButton";
import { ChevronDown } from "lucide-react";
import { useEffect } from "react";
import heroContent from "@/content/hero.json";

export const Hero = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const backgroundX = useTransform(mouseX, [0, typeof window !== 'undefined' ? window.innerWidth : 1000], [-15, 15]);
  const backgroundY = useTransform(mouseY, [0, typeof window !== 'undefined' ? window.innerHeight : 1000], [-15, 15]);

  const springX = useSpring(backgroundX, { stiffness: 40, damping: 25 });
  const springY = useSpring(backgroundY, { stiffness: 40, damping: 25 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20 md:py-0">
      {/* Advanced 3D Animated Background */}
      <motion.div 
        className="absolute inset-0 bg-gradient-dark"
        style={{ x: springX, y: springY }}
      >
        {/* Radial gradient glow effect - more subtle */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_-20%,rgba(0,255,178,0.08),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_80%_50%,rgba(0,255,178,0.04),transparent)]" />
        
        {/* Animated grid pattern - more subtle */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(hsl(var(--primary) / 0.15) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.15) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }} />
        </div>

        {/* Floating particles - fewer and more subtle */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-primary/60"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: Math.random() * 3 + 1,
                height: Math.random() * 3 + 1,
              }}
              animate={{
                y: [0, -40, 0],
                x: [0, Math.random() * 15 - 7.5, 0],
                opacity: [0, 0.6, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 4 + 4,
                repeat: Infinity,
                delay: Math.random() * 4,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Animated glow orbs - more subtle */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.35, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl"
          animate={{
            scale: [1.15, 1, 1.15],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-center max-w-5xl mx-auto px-4"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="inline-flex items-center justify-center mb-10"
          >
            <div className="glassmorphism px-5 py-2.5 rounded-full border border-primary/20 shadow-lg">
              <span className="text-xs md:text-sm font-semibold text-primary tracking-wide">
                {heroContent.badge}
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold mb-6 md:mb-8 leading-[1.1] tracking-tight"
          >
            <span className="text-foreground">
              Grow by paying only{" "}
            </span>
            <span className="text-primary">
              when you sell.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground/90 font-medium mb-10 md:mb-12 max-w-3xl mx-auto leading-relaxed px-4"
          >
            {heroContent.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-8 md:mb-10 px-4"
          >
            {heroContent.ctas.map((cta, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <GlowButton
                  href={cta.href}
                  variant={index === 0 ? "primary" : "secondary"}
                  pulse={index === 0}
                  className={index === 0 ? "text-base md:text-lg px-7 py-3.5 md:px-9 md:py-4 font-bold" : "text-base md:text-lg px-7 py-3.5 md:px-9 md:py-4 font-semibold"}
                >
                  {cta.label}
                </GlowButton>
              </motion.div>
            ))}
          </motion.div>

          {/* Trust Text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            className="text-xs md:text-sm text-muted-foreground/70 mb-20 md:mb-24 font-medium"
          >
            {heroContent.trustText}
          </motion.p>

          {/* Scroll Indicator */}
          <motion.a
            href="#trust-bar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:block"
          >
            <motion.div
              animate={{
                y: [0, 8, 0],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex flex-col items-center gap-3 cursor-pointer group"
            >
              <span className="text-[10px] text-muted-foreground/50 font-semibold uppercase tracking-widest">
                Scroll
              </span>
              <div className="w-5 h-8 border border-primary/20 rounded-full flex items-start justify-center p-1 group-hover:border-primary/40 transition-colors duration-300">
                <motion.div
                  animate={{
                    y: [0, 10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-1 h-1.5 bg-primary/60 rounded-full"
                />
              </div>
              <ChevronDown className="w-3 h-3 text-primary/30 group-hover:text-primary/50 transition-colors duration-300" />
            </motion.div>
          </motion.a>
        </motion.div>
      </Container>
    </section>
  );
};
