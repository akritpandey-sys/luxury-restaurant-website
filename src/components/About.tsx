import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <section id="about" className="py-32 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left: Images Cluster */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
            className="relative"
          >
            <div className="relative z-10 w-4/5 aspect-[4/5] rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-black/80">
              <img 
                src="https://images.unsplash.com/photo-1550966841-396ad8860ca3?q=80&w=2070&auto=format&fit=crop" 
                alt="Artisan Chef" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 will-change-transform scale-110 hover:scale-100"
              />
            </div>
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
              className="absolute -bottom-10 -right-4 z-20 w-3/5 aspect-square rounded-xl overflow-hidden border border-[#d4af37]/40 shadow-2xl shadow-black/90"
            >
              <img 
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop" 
                alt="Luxury Ambiance" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-gradient-radial from-[#d4af37]/10 to-transparent -z-10 blur-3xl opacity-50" />
          </motion.div>

          {/* Right: Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[#d4af37] uppercase tracking-[0.4em] text-xs font-bold mb-4 block">Our Origin Story</span>
              <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">
                Crafting Moments Of <br /><span className="italic font-normal">Culinary Excellence</span>
              </h2>
              <p className="text-gray-400 leading-relaxed text-lg max-w-xl">
                Founded in 1994, AURA began with a simple vision: to elevate the dining experience through sensory immersion. We don't just serve food; we compose masterpieces that celebrate the art of flavor.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-2 gap-8 pt-8 border-t border-white/5"
            >
              <div>
                <h4 className="text-white font-serif text-xl mb-2">Sustainable</h4>
                <p className="text-gray-500 text-sm">Sourcing the finest organic ingredients from local artisan farms.</p>
              </div>
              <div>
                <h4 className="text-white font-serif text-xl mb-2">Innovative</h4>
                <p className="text-gray-500 text-sm">Redefining classic cuisine with modern molecular techniques.</p>
              </div>
            </motion.div>

            <Link to="/about">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 border border-[#d4af37] text-white text-xs font-bold uppercase tracking-[0.2em] relative group overflow-hidden mt-8"
              >
                <span className="relative z-10">Read Full Story</span>
                <div className="absolute inset-0 bg-[#d4af37] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <div className="absolute inset-0 border border-[#d4af37] scale-105 opacity-0 group-hover:opacity-100 transition-all duration-300" />
              </motion.button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
