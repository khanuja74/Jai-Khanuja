import { User, Mail, Phone, MessageSquare } from "lucide-react";

export default function Contact() {
  const openWhatsApp = () => {
    window.open('https://wa.me/917757965219', '_blank');
  };

  return (
    <section id="contact" className="py-section-gap px-gutter bg-gradient-to-b from-transparent to-black relative">
      <div className="max-w-4xl mx-auto glass-pane rounded-3xl p-12 text-center border-primary/20">
        <h2 className="text-4xl md:text-5xl mb-6">Start Your Journey Today</h2>
        <p className="text-lg mb-10 text-on-surface-variant font-sans font-light">
          The stars have a message for you. Are you ready to listen?
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
          <div>
            <h4 className="font-sans text-xs font-bold text-primary mb-6 uppercase tracking-widest">
              Contact Information
            </h4>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <User className="text-primary w-5 h-5 shrink-0" />
                <span className="text-on-surface-variant font-bold font-sans">Lead Expert: Kamal K. Khanuja</span>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="text-primary w-5 h-5 shrink-0" />
                <span className="text-on-surface-variant font-sans">kkhanuja95@gmail.com</span>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="text-primary w-5 h-5 shrink-0" />
                <span className="text-on-surface-variant font-sans">+91 77579 65219</span>
              </div>
              
              <div className="pt-6">
                <button 
                  onClick={openWhatsApp}
                  className="w-full bg-[#25D366] text-white py-4 rounded-xl flex items-center justify-center gap-3 font-bold font-sans hover:opacity-90 transition-opacity"
                >
                  <MessageSquare className="w-5 h-5" />
                  Chat on WhatsApp
                </button>
              </div>
            </div>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <input 
              className="w-full bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-primary transition-colors text-white font-sans" 
              placeholder="Full Name" 
              type="text" 
            />
            <input 
              className="w-full bg-transparent border-b border-white/20 py-3 focus:outline-none focus:border-primary transition-colors text-white font-sans" 
              placeholder="Email Address" 
              type="email" 
            />
            <select className="w-full bg-black/50 border-b border-white/20 py-3 focus:outline-none focus:border-primary transition-colors text-white/50 font-sans">
              <option className="bg-black">Interest: Astrology</option>
              <option className="bg-black">Interest: Vastu</option>
              <option className="bg-black">Interest: Energy</option>
            </select>
            <button className="w-full bg-primary text-on-primary py-4 rounded-xl font-sans text-xs font-bold uppercase tracking-widest sun-button mt-6">
              Book Now
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
