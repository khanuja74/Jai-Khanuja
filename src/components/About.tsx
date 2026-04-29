import { motion } from "motion/react";
import { Compass, LayoutGrid } from "lucide-react";

export default function About() {
  return (
    <section className="py-section-gap px-gutter max-w-container-max mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl mb-6">Cosmic Harmony</h2>
        <p className="text-lg md:text-xl text-on-surface-variant max-w-3xl mx-auto font-sans font-light">
          We help you align your life using ancient astrology and vastu principles, 
          bridging celestial patterns with your earthly environment.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <motion.div 
          whileHover={{ borderColor: "rgba(242, 202, 80, 0.4)" }}
          className="glass-pane p-10 rounded-xl text-center group transition-colors"
        >
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary group-hover:scale-110 transition-transform">
            <Compass className="w-8 h-8" />
          </div>
          <h3 className="text-3xl mb-4">Astrology</h3>
          <p className="text-on-surface-variant font-sans">
            Unlocking the blueprint of your soul through celestial alignments.
          </p>
        </motion.div>

        <motion.div 
          whileHover={{ borderColor: "rgba(242, 202, 80, 0.4)" }}
          className="glass-pane p-10 rounded-xl text-center group transition-colors"
        >
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary group-hover:scale-110 transition-transform">
            <LayoutGrid className="w-8 h-8" />
          </div>
          <h3 className="text-3xl mb-4">Vastu</h3>
          <p className="text-on-surface-variant font-sans">
            Optimizing the energy flow of your physical spaces for prosperity.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
