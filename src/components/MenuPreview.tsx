"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Category = "Coffee & Drinks" | "Food" | "Gelato";

const menuData = {
  "Coffee & Drinks": [
    { name: "Espresso Siciliano", desc: "Short, strong, and perfectly crema-topped.", price: "€2", img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=800&auto=format&fit=crop" },
    { name: "Cappuccino", desc: "Rich espresso with steamed milk and a deep layer of foam.", price: "€3.5", img: "https://images.unsplash.com/photo-1572442388796-11668a67ef84?q=80&w=800&auto=format&fit=crop" },
    { name: "Aperol Spritz", desc: "The classic Italian sunset in a glass with prosecco.", price: "€8", img: "https://images.unsplash.com/photo-1560512823-829485b8bf24?q=80&w=800&auto=format&fit=crop" },
  ],
  "Food": [
    { name: "Classic Bruschetta", desc: "Toasted bread with fresh tomatoes, garlic, and basil.", price: "€6", img: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?q=80&w=800&auto=format&fit=crop" },
    { name: "Prosciutto Panini", desc: "Fresh ciabatta, parma ham, mozzarella, and arugula.", price: "€7.5", img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=800&auto=format&fit=crop" },
    { name: "Arancini al Ragù", desc: "Crispy fried rice balls filled with meat ragù and peas.", price: "€5", img: "https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=800&auto=format&fit=crop" },
  ],
  "Gelato": [
    { name: "Pistacchio Gelato", desc: "Made with authentic Bronte pistachios.", price: "€4", img: "https://images.unsplash.com/photo-1563805042-7684c8a9e9cb?q=80&w=800&auto=format&fit=crop" },
    { name: "Cannolo Siciliano", desc: "Crispy pastry tube filled with sweet ricotta.", price: "€4.5", img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=800&auto=format&fit=crop" },
    { name: "Stracciatella", desc: "Fior di latte gelato with fine chocolate shavings.", price: "€3.5", img: "https://images.unsplash.com/photo-1570197781417-0a52375c0201?q=80&w=800&auto=format&fit=crop" },
  ]
};

export default function MenuPreview() {
  const [activeCategory, setActiveCategory] = useState<Category>("Coffee & Drinks");
  const categories: Category[] = ["Coffee & Drinks", "Food", "Gelato"];

  return (
    <section id="menu" className="py-24 bg-primary relative">
      <div className="container mx-auto px-6 lg:px-12 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h4 className="text-accent uppercase tracking-[0.3em] text-sm font-bold mb-4">Taste of Italy</h4>
          <h2 className="text-4xl md:text-5xl font-serif text-secondary mb-8">Discover Our Menu</h2>
          
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 uppercase tracking-wider text-sm font-bold transition-all duration-300 rounded-xl shadow-3d
                  ${activeCategory === cat 
                    ? "bg-accent text-white" 
                    : "glass-3d text-secondary hover:bg-white"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {menuData[activeCategory].map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-3d transition-all duration-500 cursor-pointer"
              >
                {/* Image */}
                <div className="h-64 overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                  />
                </div>
                
                {/* Content */}
                <div className="p-8 text-left relative z-10 bg-white">
                  <div className="flex justify-between items-center border-b border-secondary/10 pb-4 mb-4">
                    <h3 className="text-xl font-bold text-secondary group-hover:text-accent transition-colors duration-300">{item.name}</h3>
                    <span className="text-accent font-black text-lg">{item.price}</span>
                  </div>
                  <p className="text-secondary/70 font-medium text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16"
        >
          <a href="#" className="inline-block border-b border-accent text-accent uppercase tracking-widest text-sm font-semibold pb-1 hover:text-secondary hover:border-secondary transition-colors duration-300">
            View Full Menu
          </a>
        </motion.div>

      </div>
    </section>
  );
}
