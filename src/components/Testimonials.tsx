import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Anjali Sharma",
    role: "Marketing Consultant",
    text: "The Vastu consultation for my home office brought an immediate shift in my focus. My marketing agency saw its most productive quarter yet after we realigned the energy flow according to the North-East direction."
  },
  {
    name: "Vikram Malhotra",
    role: "Tech Entrepreneur",
    text: "As a tech entrepreneur, I was skeptical, but the astrological timing for my startup launch was spot on. The insights into my planetary cycles helped me navigate a complex merger with total confidence.",
    highlight: true
  },
  {
    name: "Priya Iyer",
    role: "Interior Designer",
    text: "Integrating Vastu principles with my design projects has been a game-changer. My clients now experience not just beautiful homes, but spaces that truly nurture their peace and prosperity."
  }
];

export default function Testimonials() {
  return (
    <section className="py-section-gap px-gutter bg-surface-container-low/30">
      <div className="max-w-container-max mx-auto text-center mb-16">
        <p className="font-sans text-xs font-semibold text-primary mb-4 tracking-widest uppercase">
          Soul Stories
        </p>
        <h2 className="text-4xl md:text-5xl">Client Transformations</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {testimonials.map((t, index) => (
          <div 
            key={index} 
            className={`glass-pane p-8 rounded-xl flex flex-col italic relative ${t.highlight ? 'border-primary/30' : ''}`}
          >
            <Quote className="absolute top-4 right-4 text-primary/20 w-10 h-10" />
            <p className="text-on-surface-variant font-sans font-light leading-relaxed mb-8 relative z-10">
              "{t.text}"
            </p>
            <div className="mt-auto not-italic">
              <p className="font-bold font-sans tracking-wide">{t.name}</p>
              <p className="text-sm text-primary/60 font-sans">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
