import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop"
          alt="Luxury Dining Experience"
          className="w-full h-full object-cover scale-105 animate-slow-zoom will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
          className="mb-6 flex items-center justify-center space-x-4"
        >
          <div className="h-[1px] w-12 bg-[#d4af37]" />
          <span className="text-[#d4af37] uppercase tracking-[0.4em] text-[10px] md:text-xs font-semibold">
            Fine Dining Since 1994
          </span>
          <div className="h-[1px] w-12 bg-[#d4af37]" />
        </motion.div>

        <div className="text-reveal mb-8">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
            className="text-5xl md:text-8xl lg:text-9xl font-serif italic text-white line-height-tight"
          >
            Taste Beyond <br />
            <span className="not-italic text-[#d4af37]">Imagination</span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease: "easeOut" }}
          className="text-gray-300 text-sm md:text-lg max-w-2xl mx-auto mb-12 font-light leading-relaxed tracking-wide"
        >
          Experience premium dining with modern flavors and an unforgettable atmosphere. 
          Our kitchen blends tradition with futuristic culinary techniques.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link to="/reservation">
            <button className="group relative px-10 py-5 bg-[#d4af37] overflow-hidden rounded-full transition-all hover:pr-14">
              <span className="relative z-10 text-white text-xs font-bold uppercase tracking-[0.2em]">Reserve Now</span>
              <div className="absolute inset-0 bg-[#b8962d] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <ArrowRight className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300" size={18} />
            </button>
          </Link>

          <Link to="/menu">
            <button className="group px-10 py-5 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all duration-500 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-black/5 transition-colors">
                <Play size={12} className="fill-current ml-0.5" />
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.2em]">Explore Menu</span>
            </button>
          </Link>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 2 }}
        className="absolute bottom-12 left-12 hidden lg:flex flex-col items-start gap-4"
      >
        <div className="flex gap-4">
          <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:border-[#d4af37] transition-colors cursor-pointer group">
            <span className="text-[10px] group-hover:text-[#d4af37]">FB</span>
          </div>
          <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:border-[#d4af37] transition-colors cursor-pointer group">
            <span className="text-[10px] group-hover:text-[#d4af37]">IG</span>
          </div>
          <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:border-[#d4af37] transition-colors cursor-pointer group">
            <span className="text-[10px] group-hover:text-[#d4af37]">TW</span>
          </div>
        </div>
        <span className="text-[10px] text-white/40 uppercase tracking-[0.2em]">Scroll to discover</span>
      </motion.div>

      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent z-1" />
    </section>
  );
}
