import { BadgeCheck, Smile, History, Users } from "lucide-react";

const features = [
  {
    icon: BadgeCheck,
    title: "Accurate Insights",
    description: "Precision calculations based on NASA-grade astronomical data integrated with classical texts."
  },
  {
    icon: Smile,
    title: "Personalized Guidance",
    description: "We don't do generic. Every consultation is uniquely tailored to your specific vibration and life path."
  },
  {
    icon: History,
    title: "Modern + Traditional",
    description: "Timeless wisdom repackaged for the modern professional seeking tangible results."
  },
  {
    icon: Users,
    title: "Trusted by Clients",
    description: "A legacy of over 5,000 successful alignments across 20 countries."
  }
];

export default function Edge() {
  return (
    <section className="py-section-gap px-gutter max-w-container-max mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <div className="absolute -inset-10 bg-primary/10 blur-[60px] rounded-full"></div>
          <img 
            className="relative rounded-2xl border border-white/10 grayscale-[0.2] contrast-[1.1] w-full object-cover aspect-[3/4]" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPyTccXmC14ALWwsNZFVX8VZnoEqL-07fTsmnavvLyCp2hEi2BNBphgzwkfmF95QZ5yjfYQDGIuWYzDk9IwMb8cccjbDjIn5E0IV6-oeDnIRaqDtjKz8YYQqAzJSyDlUJsh3T0TeXeH6Rcc_pVHaMUVUeH2o8UIjIHx6wiDGdJAk-_k-Rmim0cc2zLoVa5qbPgcRdSLbG_QghjvUA_tlwnuCvIWoodoIe-GJVq02x-JbfXu3W62vjoiUIzu4DuKds04KtaLpOzew8"
            alt="Spiritual consultant pointing at a star chart"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div>
          <h2 className="text-4xl md:text-5xl mb-12">The Astroverse Edge</h2>
          <div className="space-y-10">
            {features.map((feature, index) => (
              <div key={index} className="flex gap-6">
                <feature.icon className="text-primary w-6 h-6 shrink-0" />
                <div>
                  <h4 className="text-xl font-bold mb-2 font-sans tracking-wide">{feature.title}</h4>
                  <p className="text-on-surface-variant font-sans font-light">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
