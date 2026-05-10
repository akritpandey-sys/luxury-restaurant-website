import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Users, Utensils, Calendar, Star } from 'lucide-react';

const StatCounter = ({ end, label, icon: Icon, suffix = '' }: any) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return (
    <div ref={ref} className="flex flex-col items-center p-8 space-y-4 group">
      <div className="w-16 h-16 rounded-full glass flex items-center justify-center text-[#d4af37] group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-[#d4af37]/5">
        <Icon size={28} />
      </div>
      <div className="text-center">
        <div className="text-4xl md:text-5xl font-serif text-white mb-2">
          {count}{suffix}
        </div>
        <div className="text-xs text-gray-500 uppercase tracking-widest-luxury font-bold">
          {label}
        </div>
      </div>
    </div>
  );
};

export default function Stats() {
  return (
    <section className="py-20 bg-[#0a0a0a] border-y border-white/5 relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
      />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
        <StatCounter end={50} label="Happy Customers" icon={Users} suffix="K+" />
        <StatCounter end={120} label="Premium Dishes" icon={Utensils} suffix="+" />
        <StatCounter end={15} label="Years Exp" icon={Calendar} suffix="+" />
        <StatCounter end={5} label="Luxury Rating" icon={Star} suffix="-Star" />
      </div>
    </section>
  );
}
