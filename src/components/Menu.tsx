import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const CATEGORIES = ['Signature', 'Main Course', 'Desserts', 'Drinks'];

const MENU_ITEMS = [
  {
    id: 1,
    name: 'Wagyu Gold Truffle',
    category: 'Signature',
    price: '$120',
    description: 'A5 Wagyu beef infused with black Perigord truffle and 24k gold flakes.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Ocean Pearl Scallops',
    category: 'Main Course',
    price: '$85',
    description: 'Fresh Hokkaido scallops, yuzu foam, and edible flower garnish.',
    image: 'https://images.unsplash.com/photo-1532638339109-783fb9c5f2ad?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Obsidian Fondant',
    category: 'Desserts',
    price: '$45',
    description: 'Dark cocoa lava cake with volcanic sea salt and vanilla bean reduction.',
    image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?q=80&w=1974&auto=format&fit=crop'
  },
  {
    id: 4,
    name: 'Midnight Elixir',
    category: 'Drinks',
    price: '$35',
    description: 'Smoked charcoal gin, violet liqueur, and bioluminescent botanicals.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 5,
    name: 'Elysian Lobster',
    category: 'Main Course',
    price: '$150',
    description: 'Butter-poached blue lobster with saffron risotto and micro-greens.',
    image: 'https://images.unsplash.com/photo-1551248429-40975aa49f46?q=80&w=1921&auto=format&fit=crop'
  },
  {
    id: 6,
    name: 'Solar Meringue',
    category: 'Desserts',
    price: '$50',
    description: 'Light lemon air, passionfruit core, and warm honey glaze.',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1964&auto=format&fit=crop'
  }
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Signature');

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16 space-y-4">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[#d4af37] uppercase tracking-[0.4em] text-xs font-bold"
          >
            Curated Selection
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif text-white"
          >
            The Gallery Menu
          </motion.h2>
        </div>

        {/* Categories Tab */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-12 mb-16">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs md:text-sm font-bold uppercase tracking-widest pb-2 border-b-2 transition-all duration-300 ${
                activeCategory === cat ? 'text-[#d4af37] border-[#d4af37]' : 'text-gray-500 border-transparent hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group relative bg-[#0a0a0a] border border-white/5 overflow-hidden hover:border-[#d4af37]/30 transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-8 space-y-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-serif text-white group-hover:text-[#d4af37] transition-colors">{item.name}</h3>
                    <span className="text-[#d4af37] font-bold">{item.price}</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                  <button className="text-[10px] text-white uppercase tracking-widest-luxury font-bold pt-4 border-t border-white/5 w-full text-left group-hover:pl-2 transition-all">
                    Order Detailed View
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 italic text-sm mb-8">All prices include service charge and local taxes.</p>
          <button className="px-12 py-5 bg-white text-black text-xs font-bold uppercase tracking-[0.3em] hover:bg-[#d4af37] hover:text-white transition-all duration-500 rounded-full">
            View Full Digital Menu
          </button>
        </div>
      </div>
    </section>
  );
}
