"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax effect */}
      <motion.div 
        className="absolute inset-0 z-0 overflow-hidden"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <div className="absolute inset-0 bg-[url('/hero-bg.png')] bg-cover bg-[position:center_30%] bg-no-repeat scale-105" />
        {/* Lighter overlay since the box is now more transparent */}
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-primary/100" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center mt-20 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, type: "spring", stiffness: 100 }}
          className="bg-white/15 backdrop-blur-[16px] p-10 md:p-16 rounded-[2rem] max-w-4xl mx-auto shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] border border-white/40"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-secondary mb-4 leading-tight font-bold drop-shadow-sm"
          >
            <span className="text-gradient">CIAO</span> <br className="hidden md:block" />
            <span className="italic text-4xl md:text-5xl lg:text-6xl text-secondary">Cafe, Bar & Gelateria</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-lg md:text-2xl text-secondary mb-10 max-w-2xl mx-auto font-semibold tracking-wide drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]"
          >
            Authentic taste, perfect espresso, unforgettable gelato in Catania.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          >
            <a 
              href="#reservation"
              className="px-8 py-4 bg-gradient-accent text-white font-bold tracking-wider uppercase rounded-xl shadow-3d transition-all duration-300 w-full sm:w-auto hover:scale-105"
            >
              Visit Us
            </a>
            <a 
              href="#menu"
              className="px-8 py-4 bg-white/50 border border-white text-secondary font-bold tracking-wider uppercase rounded-xl hover:bg-white transition-all duration-300 w-full sm:w-auto shadow-sm"
            >
              Explore Menu
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center"
      >
        <span className="text-secondary/60 text-xs tracking-[0.2em] uppercase mb-2">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-accent" size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
}
