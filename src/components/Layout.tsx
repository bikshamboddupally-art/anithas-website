/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, Instagram } from "lucide-react";
import { BUSINESS_INFO } from "../constants";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "bg-cream/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-10 flex justify-between items-end border-b border-primary/10 pb-4">
        <Link 
          to="/" 
          className="text-3xl font-display font-normal tracking-[2px] text-primary flex flex-col leading-none"
        >
          ANITHA'S
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-[11px] uppercase tracking-[1.5px] font-medium transition-colors hover:text-primary ${
                location.pathname === link.path ? "text-primary" : "text-ink"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-ink"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-cream border-b border-ink/5 p-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-display uppercase tracking-widest border-b border-ink/5 pb-2"
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col gap-4 mt-4">
                <a 
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex items-center gap-3 text-sm font-semibold opacity-70"
                >
                  <Phone size={16} /> {BUSINESS_INFO.phone}
                </a>
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="bg-primary text-cream py-4 rounded-xl text-center font-bold tracking-widest uppercase"
                >
                  Make an Appointment
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-cream text-ink py-16 px-10 border-t border-primary/10 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="flex flex-col gap-2">
            <h4 className="text-[9px] uppercase tracking-[1.5px] font-bold text-accent">Location</h4>
            <p className="text-xs">Nagole • Bandlaguda, Hyderabad</p>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-[9px] uppercase tracking-[1.5px] font-bold text-accent">Phone / WhatsApp</h4>
            <p className="text-xs">+91 90003 53510</p>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-[9px] uppercase tracking-[1.5px] font-bold text-accent">Hours</h4>
            <p className="text-xs">Mon – Sun: 9:00 AM – 10:00 PM</p>
          </div>
        </div>

        <div className="italic font-display text-sm text-ink/40">
          Qualified Professional — Anoos Institute Graduate
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] uppercase tracking-[1.5px] opacity-40 font-bold">
        <p>&copy; {new Date().getFullYear()} Anitha's Beauty & Bridal Services</p>
        <p>Premium Bridal Artistry</p>
      </div>
    </footer>
  );
}
