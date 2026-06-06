"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Menu", href: "#menu" },
  { name: "Specials", href: "#specials" },
  { name: "Gallery", href: "#gallery" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-4 left-4 right-4 md:top-6 md:left-1/2 md:-translate-x-1/2 md:w-[90%] lg:w-[80%] max-w-6xl z-50 transition-all duration-500 rounded-2xl",
        isScrolled
          ? "bg-white py-3 md:py-4 shadow-3d border border-secondary/10"
          : "bg-white/40 backdrop-blur-md border border-white/20 py-4 md:py-5 shadow-lg"
      )}
    >
      <div className="px-6 flex justify-between items-center">
        {/* Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleScroll(e, "#home")}
          className="text-2xl md:text-3xl font-serif font-bold tracking-widest uppercase hover:scale-105 transition-transform"
        >
          <span className="text-gradient">CIAO</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className="text-secondary hover:text-accent transition-colors text-sm uppercase tracking-wider font-bold"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#reservation"
            onClick={(e) => handleScroll(e, "#reservation")}
            className="bg-gradient-accent text-white px-6 py-2.5 rounded-full font-bold uppercase tracking-wider shadow-3d transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
          >
            Visit Us
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-secondary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-4 glass-3d rounded-2xl p-6 flex flex-col space-y-4 md:hidden shadow-3d border border-white/40"
          >
            {navLinks.map((link) => (
               <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-secondary hover:text-accent text-lg font-bold tracking-wide border-b border-secondary/5 pb-2"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#reservation"
              onClick={(e) => handleScroll(e, "#reservation")}
              className="bg-gradient-accent text-white text-center px-6 py-3 mt-4 rounded-xl font-bold uppercase tracking-wider shadow-3d transition-all hover:scale-[1.02]"
            >
              Visit Us
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
