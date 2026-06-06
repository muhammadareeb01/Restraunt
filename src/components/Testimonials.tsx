"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Marco Rossi",
    role: "Local Resident",
    content: "The best espresso in Catania, hands down. I start every morning here. The staff always greets you with a warm 'Ciao'!",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Elena Russo",
    role: "Food Blogger",
    content: "Their pistachio gelato is out of this world! It perfectly captures the authentic taste of Sicily. Highly recommend stopping by.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Julian Smith",
    role: "Tourist",
    content: "Found this gem while exploring the city. The Aperol Spritz was perfectly balanced and the atmosphere is wonderfully vibrant.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-primary relative">
      <div className="container mx-auto px-6 lg:px-12 text-center relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h4 className="text-transparent bg-clip-text bg-gradient-accent uppercase tracking-[0.3em] text-sm font-bold mb-4">Words From Our Guests</h4>
          <h2 className="text-4xl md:text-5xl font-serif text-secondary relative pb-8 inline-block">
            Loved by Locals
            {/* Modern 3D Pill Divider */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center justify-center w-24">
              <div className="h-[4px] w-full bg-gradient-accent rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),0_4px_10px_rgba(225,48,108,0.4)] relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full border-[3px] border-accent shadow-sm"></div>
              </div>
            </div>
          </h2>
        </motion.div>

        <div className="relative max-w-4xl mx-auto h-[400px] md:h-[300px]">
          <Quote className="absolute top-0 left-1/2 -translate-x-1/2 text-secondary/5 w-32 h-32 z-0" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 flex flex-col items-center justify-center z-10"
            >
              <div className="flex gap-1 mb-8 text-accent">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 + 0.3 }}
                  >
                    <Star fill="currentColor" size={20} />
                  </motion.div>
                ))}
              </div>
              
              <p className="text-xl md:text-2xl font-light text-secondary/90 italic max-w-3xl leading-relaxed mb-8">
                "{testimonials[currentIndex].content}"
              </p>
              
              <div className="flex items-center gap-4">
                <img 
                  src={testimonials[currentIndex].avatar} 
                  alt={testimonials[currentIndex].name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-accent"
                />
                <div className="text-left">
                  <h5 className="text-secondary font-bold tracking-wide uppercase text-sm">{testimonials[currentIndex].name}</h5>
                  <p className="text-secondary/50 text-xs uppercase tracking-widest">{testimonials[currentIndex].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-3 mt-8 relative z-20">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 transition-all duration-300 rounded-full ${idx === currentIndex ? "w-8 bg-accent" : "w-2 bg-secondary/30 hover:bg-secondary/50"}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
