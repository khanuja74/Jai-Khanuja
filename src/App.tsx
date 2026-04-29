import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Edge from "./components/Edge";
import Testimonials from "./components/Testimonials";
import Instagram from "./components/Instagram";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Sparkles } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen star-field">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Edge />
        <Testimonials />
        <Instagram />
        <Contact />
      </main>
      <Footer />

      {/* Mobile Floating Action Button */}
      <button 
        className="fixed bottom-8 right-8 w-16 h-16 bg-primary text-on-primary rounded-full shadow-2xl flex items-center justify-center z-50 sun-button md:hidden"
        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <Sparkles className="w-8 h-8" />
      </button>
    </div>
  );
}
