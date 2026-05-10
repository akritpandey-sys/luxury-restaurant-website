import { motion } from 'motion/react';
import { useState } from 'react';

const CATEGORIES = ['All', 'Pizza', 'Pasta', 'Burgers', 'Drinks', 'Desserts'];

const MENU_DATA = [
  { id: 1, name: 'Truffle Margherita', category: 'Pizza', price: '$28', image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?q=80&w=2070&auto=format&fit=crop' },
  { id: 2, name: 'Black Ink Linguine', category: 'Pasta', price: '$35', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=2070&auto=format&fit=crop' },
  { id: 3, name: 'Aura Signature Burger', category: 'Burgers', price: '$42', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop' },
  { id: 4, name: 'Gold Leaf Steak', category: 'Main', price: '$120', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop' },
  { id: 5, name: 'Midnight Elixir', category: 'Drinks', price: '$24', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop' },
  { id: 6, name: 'Obsidian Fondant', category: 'Desserts', price: '$18', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=2070&auto=format&fit=crop' },
];

export default function MenuPage() {
  const [activeTab, setActiveTab] = useState('All');

  const filteredItems = activeTab === 'All' 
    ? MENU_DATA 
    : MENU_DATA.filter(item => item.category === activeTab);

  return (
    <div className="pt-32 pb-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="text-[#d4af37] uppercase tracking-[0.5em] text-xs font-bold block mb-4">Epicurean Journey</span>
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">Our Menu</h1>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto" />
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`text-xs font-bold uppercase tracking-widest-luxury pb-2 transition-all duration-300 border-b-2 ${
                activeTab === cat ? 'text-[#d4af37] border-[#d4af37]' : 'text-gray-500 border-transparent hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredItems.map((item, i) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group glass overflow-hidden rounded-lg hover:border-[#d4af37]/30 transition-all border-white/5"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-serif text-white group-hover:text-[#d4af37] transition-colors">{item.name}</h3>
                  <span className="text-[#d4af37] font-bold text-lg">{item.price}</span>
                </div>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                  Experience the perfect harmony of rare ingredients and scientific precision.
                </p>
                <button className="w-full py-4 border border-white/10 text-[10px] text-white uppercase tracking-widest font-bold hover:bg-white hover:text-black transition-all">
                  Order Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
