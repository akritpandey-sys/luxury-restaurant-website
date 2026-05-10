import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="text-[#d4af37] uppercase tracking-[0.5em] text-xs font-bold block mb-4">Connect With Us</span>
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">Contact</h1>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Info Card */}
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.2 }}
             className="glass p-12 space-y-12 border-white/5"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-[#d4af37]">
                  <Phone size={20} />
                  <h4 className="text-xs uppercase tracking-widest font-bold">Call Us</h4>
                </div>
                <p className="text-white text-lg font-serif">+1 (234) 567 8901</p>
                <p className="text-white text-lg font-serif">+1 (234) 567 8902</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 text-[#d4af37]">
                  <Mail size={20} />
                  <h4 className="text-xs uppercase tracking-widest font-bold">Write Us</h4>
                </div>
                <p className="text-white text-lg font-serif">concierge@aura.com</p>
                <p className="text-white text-lg font-serif">events@aura.com</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 text-[#d4af37]">
                  <MapPin size={20} />
                  <h4 className="text-xs uppercase tracking-widest font-bold">Location</h4>
                </div>
                <p className="text-white text-lg font-serif leading-relaxed">
                  742 Grand Avenue,<br />
                  Manhattan, NY 10012
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 text-[#d4af37]">
                  <Clock size={20} />
                  <h4 className="text-xs uppercase tracking-widest font-bold">Hours</h4>
                </div>
                <p className="text-white text-sm font-serif">Tue - Sat: 17:00 - 00:00</p>
                <p className="text-white text-sm font-serif">Mon: 18:00 - 23:00</p>
                <p className="text-white text-sm font-serif">Sun: Closed</p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 relative overflow-hidden rounded-lg border border-white/10 group">
               <img 
                 src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2066&auto=format&fit=crop" 
                 alt="Manhattan Map" 
                 className="w-full h-full object-cover grayscale opacity-30 group-hover:opacity-50 transition-opacity duration-700"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                 <div className="relative">
                   <div className="absolute inset-0 bg-[#d4af37] blur-lg animate-pulse" />
                   <div className="relative w-4 h-4 bg-[#d4af37] rounded-full border-2 border-white" />
                 </div>
                 <span className="ml-4 text-[10px] text-white uppercase tracking-widest font-bold bg-black/80 px-3 py-1 rounded backdrop-blur">Manhattan District 12</span>
               </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-serif text-white">Send A Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-[#d4af37] outline-none transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Email</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-[#d4af37] outline-none transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-[#d4af37] outline-none transition-colors appearance-none">
                  <option>General Inquiry</option>
                  <option>Private Events</option>
                  <option>Feedback</option>
                  <option>Careers</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Message</label>
                <textarea rows={5} className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-[#d4af37] outline-none transition-colors resize-none"></textarea>
              </div>
              <button className="w-full py-5 bg-[#d4af37] text-white text-xs font-bold uppercase tracking-[0.4em] hover:bg-[#b8962d] transition-all shadow-xl shadow-[#d4af37]/10">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
