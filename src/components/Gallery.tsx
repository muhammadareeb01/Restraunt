"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const galleryImages = [
  { id: 1, src: "/ciao-interior.png", className: "col-span-1 row-span-2" },
  { id: 2, src: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1000&auto=format&fit=crop", className: "col-span-1 row-span-1" },
  { id: 3, src: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?q=80&w=1000&auto=format&fit=crop", className: "col-span-1 row-span-1" },
  { id: 4, src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1000&auto=format&fit=crop", className: "col-span-1 row-span-1" },
  { id: 5, src: "/ciao-gelato.png", className: "col-span-2 row-span-2" },
  { id: 6, src: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1000&auto=format&fit=crop", className: "col-span-1 row-span-1" },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 bg-primary relative">
      <div className="container mx-auto px-6 lg:px-12">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h4 className="text-transparent bg-clip-text bg-gradient-accent uppercase tracking-[0.3em] text-sm font-bold mb-4">Visual Journey</h4>
          <h2 className="text-4xl md:text-5xl font-serif text-secondary relative pb-8 inline-block">
            Life at Ciao
            {/* Modern 3D Pill Divider */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center justify-center w-24">
              <div className="h-[4px] w-full bg-gradient-accent rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),0_4px_10px_rgba(225,48,108,0.4)] relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full border-[3px] border-accent shadow-sm"></div>
              </div>
            </div>
          </h2>
        </motion.div>

        {/* CSS Grid "Masonry" */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[300px]">
          {galleryImages.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative overflow-hidden group cursor-pointer shadow-3d rounded-2xl ${img.className}`}
              onClick={() => setSelectedImage(img.src)}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-accent/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-end justify-center pb-6">
                <span className="text-white font-bold tracking-widest uppercase text-sm border-b-2 border-white pb-1 drop-shadow-md transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">View Details</span>
              </div>
              <img 
                src={img.src} 
                alt={`Gallery image ${img.id}`} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 cursor-zoom-out"
            >
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
              >
                <X size={32} />
              </button>
              
              <motion.img
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                src={selectedImage}
                alt="Enlarged view"
                className="max-w-full max-h-[90vh] object-contain rounded-sm shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              />
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
