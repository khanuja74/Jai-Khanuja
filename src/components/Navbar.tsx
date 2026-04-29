import { motion } from "motion/react";
import { Sparkles, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-yellow-500/10 bg-black/60 backdrop-blur-xl flex justify-between items-center px-8 h-20 shadow-2xl shadow-yellow-500/5">
      <div className="flex items-center gap-3">
        <Sparkles className="text-primary w-6 h-6" />
        <span className="font-serif tracking-widest uppercase text-2xl font-bold text-yellow-500 drop-shadow-[0_0_10px_rgba(212,175,55,0.4)]">
          ASTROVERSE
        </span>
      </div>
      
      <div className="hidden md:flex items-center gap-8">
        <button className="bg-primary text-on-primary px-6 py-2 rounded-full font-sans text-xs font-semibold tracking-widest uppercase sun-button">
          Book Consultation
        </button>
      </div>

      <button className="md:hidden text-primary">
        <Menu className="w-6 h-6" />
      </button>
    </nav>
  );
}
