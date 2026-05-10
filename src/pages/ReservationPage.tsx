import { motion } from 'motion/react';
import Reservation from '../components/Reservation';

export default function ReservationPage() {
  return (
    <div className="pt-32 pb-24 bg-[#0a0a0a]">
       <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="text-[#d4af37] uppercase tracking-[0.5em] text-xs font-bold block mb-4">Secure Your Experience</span>
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">Reservation</h1>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto" />
        </motion.div>
      <Reservation />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 py-24 border-t border-white/5 mt-12">
          <div className="space-y-6">
            <h3 className="text-2xl font-serif text-white uppercase tracking-widest">Private Dining</h3>
            <p className="text-gray-500 leading-relaxed font-light">
              For parties of 10 or more, we offer our Sapphire Lounge, a private sanctuary with its own sommelier and customized menu options. Perfect for birthdays, corporate achievements, or intimate weddings.
            </p>
            <button className="text-[#d4af37] uppercase tracking-[0.2em] text-xs font-bold flex items-center gap-2 group">
              Inquire About Private Dining 
              <div className="w-8 h-px bg-[#d4af37] group-hover:w-16 transition-all" />
            </button>
          </div>
          <div className="space-y-6">
            <h3 className="text-2xl font-serif text-white uppercase tracking-widest">Late Arrivals</h3>
            <p className="text-gray-500 leading-relaxed font-light">
              We hold reservations for 15 minutes. Beyond this time, we cannot guarantee the table availability, though we will do our absolute best to accommodate you in the lounge while a new table is prepared.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
