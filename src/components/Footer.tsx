import { motion } from 'motion/react';
import { Instagram, Twitter, Facebook, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#050505] pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="space-y-8">
            <Link to="/" className="text-3xl font-serif font-bold tracking-widest text-white underline-none">
              AURA<span className="text-[#d4af37]">.</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              A sensory sanctuary for the modern connoisseur. Experience the pinnacle of luxury dining in a cinematic atmosphere.
            </p>
            <div className="flex gap-6">
              <Instagram size={18} className="text-gray-500 hover:text-[#d4af37] cursor-pointer transition-colors" />
              <Twitter size={18} className="text-gray-500 hover:text-[#d4af37] cursor-pointer transition-colors" />
              <Facebook size={18} className="text-gray-500 hover:text-[#d4af37] cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h4 className="text-white text-xs uppercase tracking-[0.3em] font-bold">Discover</h4>
            <ul className="space-y-4">
              {[
                { name: 'Home', href: '/' },
                { name: 'The Gallery Menu', href: '/menu' },
                { name: 'Our Story', href: '/about' },
                { name: 'Gallery', href: '/gallery' },
                { name: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-gray-500 text-sm hover:text-[#d4af37] transition-colors">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="space-y-8">
            <h4 className="text-white text-xs uppercase tracking-[0.3em] font-bold">Service Hours</h4>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-500">Mon - Fri</span>
                <span className="text-white">18:00 - 23:00</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-500">Saturday</span>
                <span className="text-white">12:00 - 00:00</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-500">Sunday</span>
                <span className="text-white">Closed</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-8">
            <h4 className="text-white text-xs uppercase tracking-[0.3em] font-bold">Exclusive Updates</h4>
            <div className="space-y-4">
              <div className="relative group">
                <input 
                  type="email" 
                  placeholder="Official Email" 
                  className="w-full bg-white/5 border border-white/10 p-4 text-sm text-white focus:outline-none focus:border-[#d4af37]/50 transition-all pr-12"
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#d4af37]">
                  <ExternalLink size={16} />
                </button>
              </div>
              <p className="text-[10px] text-gray-600 uppercase tracking-widest leading-relaxed">
                By subscribing, you agree to our privacy policy and terms of service.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-[10px] uppercase tracking-widest">
            © 2026 Aura Luxury Dining. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[10px] text-gray-600 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
