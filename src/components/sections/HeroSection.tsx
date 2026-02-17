import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Scrambled text component with decode effect
function ScrambledText({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState("");
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((_char, index) => {
            if (index < iteration) {
              return text[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        clearInterval(interval);
      }

      iteration += 1 / 3;
    }, 30);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className="font-mono text-xs md:text-sm tracking-[0.3em] text-slate-400 uppercase">
      {displayText}
    </span>
  );
}

// Capsule pill tag component
function CapsuleTag() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="inline-flex items-center gap-3"
    >
      <span className="px-5 py-2 border border-gold-400/60 rounded-full text-xs font-medium tracking-[0.25em] uppercase text-gold-400 bg-transparent">
        Psychology
      </span>
      <span className="text-gold-400/60">×</span>
      <span className="px-5 py-2 border border-gold-400/60 rounded-full text-xs font-medium tracking-[0.25em] uppercase text-gold-400 bg-transparent">
        Corporate
      </span>
    </motion.div>
  );
}

// CTA Button components
function CTAButtons() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.8 }}
      className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10"
    >
      <a href="#schedule" className="px-10 py-4 bg-gold-400 text-primary font-semibold rounded-lg uppercase tracking-widest text-sm transition-all duration-300 hover:bg-gold-500 hover:shadow-xl hover:shadow-gold-400/20 hover:-translate-y-0.5 inline-block">
        View Schedule
      </a>
      <a href="#about" className="px-10 py-4 border border-white/40 text-white font-semibold rounded-lg uppercase tracking-widest text-sm transition-all duration-300 hover:border-white hover:bg-white/10 hover:-translate-y-0.5 inline-block">
        Learn More
      </a>
    </motion.div>
  );
}

{/*
// Scroll indicator with mouse icon
function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.8, duration: 0.8 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
    >
      <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-1.5 h-1.5 bg-white/70 rounded-full"
        />
      </div>
      <span className="text-white/40 text-xs uppercase tracking-widest">Scroll</span>
    </motion.div>
  );
}
*/}

// Main Hero Section component
export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background layers */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(to bottom, 
            rgba(2, 6, 23, 0.85), 
            rgba(2, 6, 23, 0.75), 
            rgba(2, 6, 23, 0.9)), 
            url('/hero-bg.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />

      {/* Neural brain glow effect overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top center glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold-400/5 rounded-full blur-[120px]" />
        {/* Neural network pattern overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(226, 167, 46, 0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      {/* Silhouettes at bottom - decorative gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary to-transparent pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 text-center">

        {/* Tagline section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center gap-4 mb-6"
        >
          {/* Scrambled text */}
          <ScrambledText text="UNLOCKING THE POWER OF CORPORATE PSYCHOLOGY" />

          {/* Capsule pill */}
          <CapsuleTag />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
          className="font-playfair text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold text-offwhite leading-tight"
        >
          Recalibration
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-6 text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed font-light"
        >
          Exploring how we apply corporate psychology to transform workplaces, leadership, and human potential.
        </motion.p>

        {/* CTA Buttons */}
        <CTAButtons />
      </div>

      {/* Scroll Indicator */}
      {/*<ScrollIndicator />*/}
    </section>
  );
}
