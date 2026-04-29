import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Kundli Reading",
    description: "Deep dive into your birth chart to understand your purpose, career, and relationships.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuABtEHm0Zw7QyDryVbI7ikITNqTF7FrsEPqY9fpBHoITfZu-4cfBfBtFrAKPyB4tCN3mx-r0Rv68z_L-MxtaLNOcm2YIVzV3odCjgvZ4nCjqC3MjsOaEXXktWb15Xzyc_iRUjtY5hF6iJLWNgpPIXqfVx1ok0BEqzaUBDFj6iABdR154x_VErJ2nCDH1TCZ0NV3HcQzFE55WCc-ylnTCdruUw41EmSQf1X0YlSXqtGp2mDWVYa_5O7myO25w0blFwiQRAY1f8Di10g",
    alt: "Intricate anatomical chart with golden constellations"
  },
  {
    title: "Vastu Audit",
    description: "Transform your home or office into a magnet for success and peace through spatial geometry.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBK48ww_h-kA8toBjWfB5smx0WkRCh7byqcGtj6c1QK3c7QllYEcD036jsF2ruibeamyewtZ7Vk7hiMnJJ7k1AhnFHFwgYI0vxlKFERW0yyitLWADZ42zGivOqDfaz6mko9E9v3kn_HnYDowMRC7na0vBb9kxCoSa4gltJTICV8-P_K-aWISb-HBN9VnKQwYwluB29r1vN5ItCvNeSwrxexdhr-i7f16a4gJ2fXQkG4hMZqSjMVDz1_Na449ADtSK2FGCcg2pHFY-4",
    alt: "Modern minimal home interior with golden sunlight"
  }
];

export default function Services() {
  return (
    <section className="py-section-gap bg-surface-container-lowest/50 relative overflow-hidden">
      <div className="absolute -right-20 top-0 w-80 h-80 bg-primary/5 blur-[120px] rounded-full"></div>
      
      <div className="px-gutter max-w-container-max mx-auto relative z-10">
        <div className="mb-16">
          <p className="font-sans text-xs font-semibold text-primary mb-4 tracking-widest uppercase">
            Sacred Services
          </p>
          <h2 className="text-4xl md:text-5xl">Paths to Alignment</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="flex flex-col glass-pane rounded-xl overflow-hidden group"
            >
              <div className="h-64 overflow-hidden">
                <img 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  src={service.image} 
                  alt={service.alt}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h4 className="text-3xl mb-3">{service.title}</h4>
                <p className="text-on-surface-variant font-sans font-light mb-8 flex-grow">
                  {service.description}
                </p>
                <button className="text-primary font-sans text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
                  Book Now <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
