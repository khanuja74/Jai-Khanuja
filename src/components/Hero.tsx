import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 px-gutter text-center overflow-hidden">
      {/* Background Glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/10 blur-[100px] rounded-full"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 max-w-4xl"
      >
        <p className="font-sans text-xs font-semibold text-primary mb-6 tracking-[0.3em] uppercase">
          Ethereal Wisdom for Modern Life
        </p>
        <h1 className="text-6xl md:text-8xl mb-8 leading-tight">
          Align Your Life with the <br />
          <span className="text-primary italic font-serif">Universe</span>
        </h1>
        <p className="text-xl md:text-2xl text-on-surface-variant mb-12 max-w-2xl mx-auto font-sans font-light">
          Astrology | Vastu | Energy Balance
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button className="w-full sm:w-auto bg-primary text-on-primary px-10 py-4 rounded-full font-sans text-sm font-bold tracking-widest uppercase sun-button">
            Book Consultation
          </button>
          <button className="w-full sm:w-auto border border-primary/40 text-primary px-10 py-4 rounded-full font-sans text-sm font-bold tracking-widest uppercase hover:bg-primary/10 transition-all">
            Follow on Instagram
          </button>
        </div>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="mt-20 z-10"
      >
        <ChevronDown className="text-primary/40 w-10 h-10" />
      </motion.div>
    </section>
  );
}
