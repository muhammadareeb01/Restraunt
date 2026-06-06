"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const specials = [
  {
    id: 1,
    name: "Signature Pistachio Croissant",
    desc: "Freshly baked butter croissant filled with our famous Bronte pistachio cream and dusted with powdered sugar.",
    img: "https://images.unsplash.com/photo-1623366302587-b26ef8ae9dbb?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Authentic Cannoli Siciliani",
    desc: "A true Catania staple. Crisp shells filled with sweet sheep's milk ricotta, chocolate chips, and candied orange.",
    img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Aperitivo Sunset Hour",
    desc: "Enjoy the golden hour with an Aperol Spritz, accompanied by our complimentary selection of bruschetta and olives.",
    img: "https://images.unsplash.com/photo-1560512823-829485b8bf24?q=80&w=1200&auto=format&fit=crop",
  }
];

export default function SpecialDishes() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % specials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % specials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + specials.length) % specials.length);
  };

  return (
    <section id="specials" className="py-24 bg-primary relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 text-center relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h4 className="text-transparent bg-clip-text bg-gradient-accent uppercase tracking-[0.3em] text-sm font-bold mb-4">House Specials</h4>
          <h2 className="text-4xl md:text-5xl font-serif text-secondary relative pb-8 inline-block">
            Our Bestsellers
            {/* Modern 3D Pill Divider */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center justify-center w-24">
              <div className="h-[4px] w-full bg-gradient-accent rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),0_4px_10px_rgba(225,48,108,0.4)] relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full border-[3px] border-accent shadow-sm"></div>
              </div>
            </div>
          </h2>
        </motion.div>

        <div className="relative w-full max-w-5xl mx-auto h-[600px] rounded-[2rem] overflow-hidden group shadow-3d border border-white/60">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${specials[currentIndex].img})` }}
              />
              {/* Gradient overlay for readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-10 md:p-16 text-left">
                <motion.h3 
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.6, type: "spring" }}
                  className="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-md"
                >
                  {specials[currentIndex].name}
                </motion.h3>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="text-white/90 text-lg max-w-2xl font-medium leading-relaxed mb-8 drop-shadow-sm"
                >
                  {specials[currentIndex].desc}
                </motion.p>
                <motion.button 
                  initial={{ y: 20, opacity: 0, scale: 0.9 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                  className="px-8 py-3 bg-gradient-accent text-white uppercase tracking-widest text-sm font-bold rounded-full shadow-3d hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  Try It Today
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <button 
            onClick={prevSlide}
            className="absolute top-1/2 -translate-y-1/2 left-4 md:left-8 w-12 h-12 bg-primary/50 backdrop-blur-md rounded-full flex items-center justify-center text-secondary hover:bg-accent hover:text-primary transition-colors duration-300 opacity-0 group-hover:opacity-100"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={nextSlide}
            className="absolute top-1/2 -translate-y-1/2 right-4 md:right-8 w-12 h-12 bg-primary/50 backdrop-blur-md rounded-full flex items-center justify-center text-secondary hover:bg-accent hover:text-primary transition-colors duration-300 opacity-0 group-hover:opacity-100"
          >
            <ChevronRight size={24} />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-6 right-10 flex gap-3">
            {specials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? "w-8 bg-accent" : "w-2 bg-secondary/50"}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
