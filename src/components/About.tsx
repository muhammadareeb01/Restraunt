"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function Counter({ from, to, duration = 2, suffix = "" }: { from: number; to: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    
    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      
      // easeOutQuart
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeProgress * (to - from) + from));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function About() {
  return (
    <section id="about" className="py-24 bg-primary relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Image Grid */}
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative z-10 rounded-2xl overflow-hidden shadow-3d"
            >
              <img 
                src="/ciao-interior.png" 
                alt="Cafe Interior" 
                className="w-full h-[500px] object-cover"
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-10 -right-10 z-20 hidden md:block border-[12px] border-primary rounded-2xl overflow-hidden shadow-3d"
            >
              <img 
                src="/ciao-gelato.png" 
                alt="Delicious Gelato" 
                className="w-64 h-64 object-cover"
              />
            </motion.div>
          </div>

          {/* Right: Text Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h4 className="text-transparent bg-clip-text bg-gradient-accent uppercase tracking-[0.3em] text-sm font-bold mb-4">Our Story</h4>
              <h2 className="text-4xl md:text-5xl font-serif text-secondary relative pb-8 inline-block mb-6">
                The Heart of Catania
                {/* Modern 3D Pill Divider */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center justify-center w-24">
                  <div className="h-[4px] w-full bg-gradient-accent rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),0_4px_10px_rgba(225,48,108,0.4)] relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full border-[3px] border-accent shadow-sm"></div>
                  </div>
                </div>
              </h2>
              <p className="text-secondary/80 mb-6 font-medium leading-relaxed text-lg">
                Located in the heart of Catania, Ciao Cafe Bar Gelateria is a beloved local spot where tradition meets modern flavor. Whether it is your morning espresso, an afternoon gelato, or evening Aperol, we bring the true Sicilian lifestyle to your table.
              </p>
              <p className="text-secondary/80 mb-10 font-medium leading-relaxed text-lg">
                Step into our vibrant cafe and let our artisanal flavors, warm hospitality, and lively atmosphere make you feel right at home. Ciao!
              </p>
            </motion.div>

            {/* Counters */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-secondary/10">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3 className="text-4xl font-serif text-highlight mb-2">
                  <Counter from={0} to={20} suffix="+" />
                </h3>
                <p className="text-secondary/70 text-xs md:text-sm uppercase tracking-wider font-bold">Gelato Flavors</p>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <h3 className="text-4xl font-serif text-highlight mb-2">
                  <Counter from={0} to={1} suffix="k+" />
                </h3>
                <p className="text-secondary/70 text-xs md:text-sm uppercase tracking-wider font-bold">Happy Locals</p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <h3 className="text-4xl font-serif text-highlight mb-2">
                  <Counter from={0} to={5} suffix="" />
                </h3>
                <p className="text-secondary/70 text-xs md:text-sm uppercase tracking-wider font-bold">Stars on Maps</p>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
