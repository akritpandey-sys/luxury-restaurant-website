import { motion } from 'motion/react';
import Stats from '../components/Stats';

export default function AboutPage() {
  return (
    <div className="pt-32 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-24">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative aspect-[21/9] overflow-hidden rounded-2xl mb-16 border border-white/10"
        >
          <img 
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop" 
            alt="Interior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <h1 className="text-6xl md:text-8xl font-serif text-white italic">The Legacy</h1>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-8">
            <span className="text-[#d4af37] uppercase tracking-[0.5em] text-xs font-bold block">Since 1994</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">
              A Symphony Of Taste <br /> And Atmosphere
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed font-light">
              Founded over three decades ago, AURA has always been at the intersection of culinary tradition and avant-garde design. Our philosophy is rooted in the belief that dining should be a complete sensory reset.
            </p>
            <p className="text-gray-500 leading-relaxed">
              Every texture, every lighting adjustment, and every ingredient is curated to provide an escape from the ordinary. We partner with local artisans and global labs to bring you flavors that feel like memories from the future.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="aspect-square glass p-8 flex flex-col justify-center items-center text-center space-y-4 border-[#d4af37]/10">
              <span className="text-3xl font-serif text-[#d4af37]">01</span>
              <h4 className="text-white uppercase tracking-widest font-bold">Innovation</h4>
              <p className="text-xs text-gray-500">Pushing the boundaries of molecular gastronomy.</p>
            </div>
            <div className="aspect-square glass p-8 flex flex-col justify-center items-center text-center space-y-4 border-[#d4af37]/10">
              <span className="text-3xl font-serif text-[#d4af37]">02</span>
              <h4 className="text-white uppercase tracking-widest font-bold">Nature</h4>
              <p className="text-xs text-gray-500">Honoring the raw essence of seasonal produce.</p>
            </div>
            <div className="aspect-square glass p-8 flex flex-col justify-center items-center text-center space-y-4 border-[#d4af37]/10">
              <span className="text-3xl font-serif text-[#d4af37]">03</span>
              <h4 className="text-white uppercase tracking-widest font-bold">Artistry</h4>
              <p className="text-xs text-gray-500">Visual presentation as a form of high art.</p>
            </div>
            <div className="aspect-square glass p-8 flex flex-col justify-center items-center text-center space-y-4 border-[#d4af37]/10">
              <span className="text-3xl font-serif text-[#d4af37]">04</span>
              <h4 className="text-white uppercase tracking-widest font-bold">Essence</h4>
              <p className="text-xs text-gray-500">Capturing the true soul of luxury hospitality.</p>
            </div>
          </div>
        </div>
      </div>
      
      <Stats />
      
      <div className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2 aspect-square overflow-hidden rounded-lg">
            <img 
              src="https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1968&auto=format&fit=crop" 
              alt="Chef" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-full md:w-1/2 space-y-8">
            <h3 className="text-4xl font-serif text-white italic text-[#d4af37]">Meet Our Mastermind</h3>
            <p className="text-gray-400 text-lg">Chef Julian Valenti brings his Michelin pedigree and a passion for science to AURA, creating a menu that challenges expectations.</p>
            <div className="w-16 h-px bg-[#d4af37]" />
            <p className="text-white text-sm uppercase tracking-[0.2em] font-bold">Executive Chef Julian Valenti</p>
          </div>
        </div>
      </div>
    </div>
  );
}
