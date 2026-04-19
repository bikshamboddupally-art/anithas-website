/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Phone, Mail, MapPin, Instagram, MessageCircle, Clock } from "lucide-react";
import { BUSINESS_INFO } from "../constants";

export default function Contact() {
  const contactItems = [
    { icon: Phone, label: "Phone", value: BUSINESS_INFO.phone, href: `tel:${BUSINESS_INFO.phone}` },
    { icon: MessageCircle, label: "WhatsApp", value: BUSINESS_INFO.whatsapp, href: `https://wa.me/${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}` },
    { icon: Mail, label: "Email", value: BUSINESS_INFO.email, href: `mailto:${BUSINESS_INFO.email}` },
    { icon: MapPin, label: "Location", value: "Nagole - Bandlaguda, Hyderabad", href: "#" },
    { icon: Clock, label: "Opening Hours", value: BUSINESS_INFO.workingHours, href: "#" },
  ];

  return (
    <div className="pt-40 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-32 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-6"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary">Get in Touch</span>
            <h1 className="text-6xl md:text-9xl font-display font-medium tracking-tighter leading-[0.8] mb-8">
              RESERVE <br /> 
              <span className="italic">Your Glow.</span>
            </h1>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div className="flex flex-col gap-12">
            <div className="bg-white p-12 rounded-[60px] border border-primary/10 shadow-sm flex flex-col gap-10">
              <h3 className="text-3xl font-display">Send a message</h3>
              <form 
                className="flex flex-col gap-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you for your request! Anitha will contact you shortly.");
                }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-4 mb-2">Full Name</label>
                    <input required type="text" placeholder="Your Name" className="bg-cream/50 px-8 py-4 rounded-2xl border-none focus:ring-2 focus:ring-primary/20 transition-all text-sm outline-none" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-4 mb-2">Phone Number</label>
                    <input required type="tel" placeholder="Your Phone" className="bg-cream/50 px-8 py-4 rounded-2xl border-none focus:ring-2 focus:ring-primary/20 transition-all text-sm outline-none" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-4 mb-2">Service Required</label>
                  <select required className="bg-cream/50 px-8 py-4 rounded-2xl border-none focus:ring-2 focus:ring-primary/20 transition-all text-sm outline-none bg-none appearance-none">
                    <option value="">Select a service...</option>
                    <option>Bridal Makeup</option>
                    <option>Party Makeup</option>
                    <option>Pre-Bridal Package</option>
                    <option>Hair Styling</option>
                    <option>Saree Draping</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-4 mb-2">Message</label>
                  <textarea required rows={4} placeholder="Describe your event and requested date..." className="bg-cream/50 px-8 py-4 rounded-2xl border-none focus:ring-2 focus:ring-primary/20 transition-all text-sm outline-none resize-none" />
                </div>
                <button 
                  type="submit" 
                  className="btn-editorial-primary mt-4 w-full"
                >
                  Request Booking
                </button>
              </form>
            </div>

            <div className="p-10 bg-secondary/20 rounded-[40px] flex flex-col gap-8">
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary">Information</h4>
              <p className="text-xl font-display leading-relaxed opacity-70">
                You can reach us through any of the following channels. We typically respond within 1-2 hours during business hours.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-4">
                <div className="flex flex-col gap-2">
                  <p className="text-[10px] uppercase tracking-widest font-bold opacity-40">Working Hours</p>
                  <div className="flex items-center gap-3 text-sm">
                    <Clock size={16} className="text-primary" />
                    <span className="font-semibold">{BUSINESS_INFO.workingHours}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-[10px] uppercase tracking-widest font-bold opacity-40">Service Area</p>
                  <div className="flex items-center gap-3 text-sm">
                    <MapPin size={16} className="text-primary" />
                    <span className="font-semibold">Hyderabad Wide</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-12 sticky top-40">
            <h3 className="text-4xl font-display font-medium tracking-tight">Direct Channels</h3>
            <div className="flex flex-col gap-6">
              {contactItems.map((item, i) => (
                <motion.a
                  key={i}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="group flex flex-col gap-2 p-8 rounded-[40px] bg-white border border-secondary/20 hover:border-primary/40 transition-all shadow-sm"
                >
                  <div className="flex justify-between items-center w-full">
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 rounded-full bg-secondary/30 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-cream transition-colors">
                        <item.icon size={20} />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] uppercase tracking-widest font-bold opacity-40">{item.label}</span>
                        <span className="text-xl font-display tracking-tight text-ink/80">{item.value}</span>
                      </div>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="flex flex-col gap-8 p-12 bg-primary text-cream rounded-[60px] shadow-2xl shadow-primary/20">
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-60">Location Details</h4>
              <p className="font-display text-4xl leading-tight">
                {BUSINESS_INFO.address.split(',').slice(0, 2).join(',')}
                <br />
                <span className="italic opacity-70">Hyderabad.</span>
              </p>
              <div className="h-[1px] w-full bg-cream/20" />
              <div className="flex flex-col gap-2 opacity-70 text-sm">
                <p>📍 {BUSINESS_INFO.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
