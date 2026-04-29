export default function Footer() {
  return (
    <footer className="w-full py-12 px-8 border-t border-yellow-500/20 bg-black">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-7xl mx-auto">
        <div>
          <span className="text-lg font-bold text-yellow-500 font-serif tracking-widest uppercase mb-4 block">
            ASTROVERSE
          </span>
          <p className="font-serif text-sm tracking-wide text-white/40 max-w-sm">
            © 2024 ASTROVERSE. HARMONIZING COSMIC ENERGIES.
          </p>
        </div>
        
        <div className="flex flex-wrap gap-8 md:justify-end">
          <a href="#" className="text-white/40 hover:text-yellow-500/80 font-serif text-sm tracking-wide transition-all hover:translate-y-[-2px]">
            Consultations
          </a>
          <a href="#" className="text-white/40 hover:text-yellow-500/80 font-serif text-sm tracking-wide transition-all hover:translate-y-[-2px]">
            Zodiac Guide
          </a>
          <a href="#" className="text-white/40 hover:text-yellow-500/80 font-serif text-sm tracking-wide transition-all hover:translate-y-[-2px]">
            Vastu Audit
          </a>
          <a href="#" className="text-white/40 hover:text-yellow-500/80 font-serif text-sm tracking-wide transition-all hover:translate-y-[-2px]">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
