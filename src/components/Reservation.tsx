import { motion } from 'motion/react';
import { Calendar, Users, MapPin } from 'lucide-react';

export default function Reservation() {
  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop" 
          alt="Atmosphere" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="glass p-12 md:p-20 space-y-10 border-[#d4af37]/10"
        >
          <div className="space-y-4">
            <span className="text-[#d4af37] uppercase tracking-[0.5em] text-xs font-bold block">Unforgettable Eve</span>
            <h2 className="text-4xl md:text-6xl font-serif text-white">Reserve Your Table</h2>
          </div>

          <p className="text-gray-400 text-lg font-light">
            Due to the exclusive nature of our dining experience, we recommend booking 48 hours in advance.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 border border-white/5 bg-white/5 rounded-xl hover:border-[#d4af37]/30 transition-all cursor-pointer">
              <Calendar className="mx-auto text-[#d4af37] mb-4" size={24} />
              <p className="text-xs uppercase tracking-widest-luxury text-white">Select Date</p>
            </div>
            <div className="p-6 border border-white/5 bg-white/5 rounded-xl hover:border-[#d4af37]/30 transition-all cursor-pointer">
              <Users className="mx-auto text-[#d4af37] mb-4" size={24} />
              <p className="text-xs uppercase tracking-widest-luxury text-white">2 Persons</p>
            </div>
            <div className="p-6 border border-white/5 bg-white/5 rounded-xl hover:border-[#d4af37]/30 transition-all cursor-pointer">
              <MapPin className="mx-auto text-[#d4af37] mb-4" size={24} />
              <p className="text-xs uppercase tracking-widest-luxury text-white">Main Salon</p>
            </div>
          </div>

          <button className="w-full py-6 bg-[#d4af37] text-white text-xs font-bold uppercase tracking-[0.4em] rounded-lg hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all duration-500">
            Confirm Booking Request
          </button>

          <div className="pt-8 border-t border-white/5 text-gray-500 text-[10px] uppercase tracking-widest flex flex-col md:flex-row justify-center gap-8">
            <span>+1 (234) 567 8901</span>
            <span>reservations@aura-dining.com</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
