"use client";

import { motion } from "framer-motion";

export default function Reservation() {
  return (
    <section id="reservation" className="relative py-24 flex items-center justify-center min-h-[800px]">
      {/* Background Image with Blur */}
      <div 
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center bg-fixed"
      />
      <div className="absolute inset-0 bg-primary/90 backdrop-blur-md" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-4xl mx-auto glass-3d p-10 md:p-16 rounded-3xl shadow-3d">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h4 className="text-accent uppercase tracking-[0.3em] text-sm font-bold mb-4">Secure Your Experience</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-secondary mb-4">Visit Us</h2>
            <p className="text-secondary/80 font-medium max-w-xl mx-auto">
              Drop by for a quick espresso, or reserve a table for a relaxed afternoon with friends.
            </p>
          </motion.div>

          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <label className="block text-secondary/80 uppercase tracking-widest text-xs font-bold mb-2">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-transparent border-b border-secondary/20 pb-3 text-secondary placeholder-secondary/50 focus:outline-none focus:border-accent transition-colors duration-300"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <label className="block text-secondary/80 uppercase tracking-widest text-xs font-bold mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-transparent border-b border-secondary/20 pb-3 text-secondary placeholder-secondary/50 focus:outline-none focus:border-accent transition-colors duration-300"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <label className="block text-secondary/80 uppercase tracking-widest text-xs font-bold mb-2">Date & Time</label>
                <input 
                  type="datetime-local" 
                  className="w-full bg-transparent border-b border-secondary/20 pb-3 text-secondary focus:outline-none focus:border-accent transition-colors duration-300"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <label className="block text-secondary/80 uppercase tracking-widest text-xs font-bold mb-2">Number of Guests</label>
                <select className="w-full bg-transparent border-b border-secondary/20 pb-3 text-secondary focus:outline-none focus:border-accent transition-colors duration-300 [&>option]:bg-white appearance-none cursor-pointer">
                  <option value="1">1 Person</option>
                  <option value="2">2 People</option>
                  <option value="3">3 People</option>
                  <option value="4">4 People</option>
                  <option value="5">5 People</option>
                  <option value="6+">6+ People</option>
                </select>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="pt-8 text-center"
            >
              <button 
                type="submit"
                className="group relative inline-flex items-center justify-center px-12 py-4 font-bold text-white uppercase tracking-widest bg-accent rounded-xl shadow-3d overflow-hidden transition-all duration-300"
              >
                <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-highlight rounded-full group-hover:w-full group-hover:h-56"></span>
                <span className="relative group-hover:text-white transition-colors duration-300">Confirm Booking</span>
              </button>
            </motion.div>
          </form>
        </div>
      </div>
    </section>
  );
}
