import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    name: 'Alexander Rossi',
    role: 'Food Critic',
    text: 'The Wagyu Gold is an absolute masterpiece. I have dined in Michelin establishments worldwide, but AURA offers an atmosphere that is truly second to none.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Elena Vance',
    role: 'Design Director',
    text: 'Every detail, from the minimalist plate design to the obsidian textures of the walls, speaks of absolute luxury. It is a sensory journey that exceeds all expectations.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Marcus Thorne',
    role: 'Tech Founder',
    text: 'Incredible execution on the tech-fusion drinks. The Midnight Elixir was transformative. Perfect for high-end business meetings or intimate celebrations.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop'
  }
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="space-y-4">
            <span className="text-[#d4af37] uppercase tracking-[0.4em] text-xs font-bold block">The Verdict</span>
            <h2 className="text-4xl md:text-6xl font-serif text-white">Client Narratives</h2>
          </div>
          <p className="text-gray-500 max-w-sm text-sm">Join the elite community of diners who have experienced the AURA lifestyle.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="glass p-10 flex flex-col space-y-8 relative group hover:border-[#d4af37]/20 transition-all hover:-translate-y-2"
            >
              <Quote className="text-[#d4af37]/20 absolute top-8 right-8" size={60} />
              
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="fill-[#d4af37] text-[#d4af37]" />
                ))}
              </div>

              <p className="text-gray-300 italic leading-relaxed text-lg">"{review.text}"</p>

              <div className="flex items-center gap-4 pt-8 border-t border-white/5">
                <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover border border-[#d4af37]/50" />
                <div>
                  <h4 className="text-white font-serif tracking-wide">{review.name}</h4>
                  <p className="text-gray-500 text-[10px] uppercase tracking-widest">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
