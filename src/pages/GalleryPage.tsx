import { motion } from 'motion/react';

const IMAGES = [
  'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop', // Drink
  'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop', // Steak
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop', // Ambiance
  'https://images.unsplash.com/photo-1551248429-40975aa49f46?q=80&w=1921&auto=format&fit=crop', // Lobster
  'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?q=80&w=1974&auto=format&fit=crop', // Dessert
  'https://images.unsplash.com/photo-1550966841-396ad8860ca3?q=80&w=2070&auto=format&fit=crop', // Chef
  'https://images.unsplash.com/photo-1532638339109-783fb9c5f2ad?q=80&w=2070&auto=format&fit=crop', // Scallops
  'https://images.unsplash.com/photo-1560717789-0ac7c58ac90a?q=80&w=2070&auto=format&fit=crop', // Interior Detail
];

export default function GalleryPage() {
  return (
    <div className="pt-32 pb-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="text-[#d4af37] uppercase tracking-[0.5em] text-xs font-bold block mb-4">Visual immersion</span>
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">Gallery</h1>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto" />
        </motion.div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {IMAGES.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative overflow-hidden rounded-lg border border-white/5 group"
            >
              <img 
                src={img} 
                alt={`Gallery ${i}`} 
                className="w-full h-auto object-cover group-hover:scale-110 grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer"
              />
              <div className="absolute inset-0 bg-[#d4af37]/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
