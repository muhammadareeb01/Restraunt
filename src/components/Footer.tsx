"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";

const Instagram = ({ size = 24 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Facebook = ({ size = 24 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Twitter = ({ size = 24 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-white pt-24 pb-8 border-t border-secondary/10">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-3xl font-serif font-bold text-accent tracking-widest uppercase mb-6">CIAO</h3>
            <p className="text-secondary/70 font-medium leading-relaxed mb-6">
              An authentic Sicilian cafe, bar, and gelateria. Experience the true taste of Catania with our daily fresh pastries and artisan gelato.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-secondary/20 flex items-center justify-center text-secondary/70 hover:text-white hover:bg-accent hover:border-accent transition-colors duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-secondary/20 flex items-center justify-center text-secondary/70 hover:text-white hover:bg-accent hover:border-accent transition-colors duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-secondary/20 flex items-center justify-center text-secondary/70 hover:text-white hover:bg-accent hover:border-accent transition-colors duration-300">
                <Twitter size={18} />
              </a>
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-secondary uppercase tracking-widest text-sm font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start text-secondary/70 font-medium group">
                <MapPin className="text-accent mr-3 mt-1 shrink-0 group-hover:scale-110 transition-transform" size={18} />
                <span>Via Cristoforo Colombo, 40<br />95121 Catania CT, Italy</span>
              </li>
              <li className="flex items-center text-secondary/70 font-medium group">
                <Phone className="text-accent mr-3 shrink-0 group-hover:scale-110 transition-transform" size={18} />
                <span>+39 375 681 1864</span>
              </li>
              <li className="flex items-center text-secondary/70 font-medium group">
                <Mail className="text-accent mr-3 shrink-0 group-hover:scale-110 transition-transform" size={18} />
                <span>ciao@catania-cafe.com</span>
              </li>
            </ul>
          </motion.div>

          {/* Opening Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-secondary uppercase tracking-widest text-sm font-bold mb-6">Opening Hours</h4>
            <ul className="space-y-3">
              <li className="flex justify-between text-secondary/70 font-medium border-b border-secondary/10 pb-2">
                <span>Mon - Thu</span>
                <span>7:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between text-secondary/70 font-medium border-b border-secondary/10 pb-2">
                <span>Fri - Sat</span>
                <span>7:00 AM - 11:30 PM</span>
              </li>
              <li className="flex justify-between text-secondary/70 font-medium border-b border-secondary/10 pb-2">
                <span>Sunday</span>
                <span>8:00 AM - 9:00 PM</span>
              </li>
            </ul>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="h-full min-h-[200px]"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12648.775836279178!2d15.0805175!3d37.5028441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1313e2dfb1f251c5%3A0xc3418ba0c8ed92b!2sVia%20Cristoforo%20Colombo%2C%2040%2C%2095121%20Catania%20CT%2C%20Italy!5e0!3m2!1sen!2s!4v1683111234567!5m2!1sen!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(50%) contrast(90%)' }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-xl shadow-3d"
            />
          </motion.div>

        </div>

        {/* Copyright */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="pt-8 border-t border-secondary/10 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-secondary/50 text-xs font-bold tracking-wider mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} CIAO CAFE BAR GELATERIA. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-6 text-secondary/50 text-xs font-bold tracking-wider">
            <a href="#" className="hover:text-accent transition-colors">PRIVACY POLICY</a>
            <a href="#" className="hover:text-accent transition-colors">TERMS OF SERVICE</a>
          </div>
        </motion.div>

      </div>
    </footer>
  );
}
