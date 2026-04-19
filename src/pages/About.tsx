/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { BUSINESS_INFO, WHY_CHOOSE_US } from "../constants";

export default function About() {
  return (
    <div className="pt-40 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-6"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary">The Artistry</span>
            <h1 className="text-6xl md:text-9xl font-display font-medium tracking-tighter leading-[0.8] mb-8">
              ABOUT <br /> 
              <span className="italic">Anitha.</span>
            </h1>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-6 prose prose-ink">
              <h3 className="text-3xl font-display tracking-tight">Elegance in Every Stroke</h3>
              <p className="text-lg text-ink/70 leading-relaxed">
                Anitha is a professional makeup artist and beauty specialist based in Nagole, Hyderabad. 
                Through her brand <strong>Anitha’s Beauty and Bridal Services</strong>, she provides 
                high-quality bridal makeup, party makeup, and complete beauty services for weddings 
                and special occasions.
              </p>
              <p className="text-lg text-ink/70 leading-relaxed">
                With years of hands-on experience in the beauty industry, she focuses on enhancing natural 
                beauty while ensuring every client feels confident and radiant on their special day. 
                She earned her prestigious qualification from the world-renowned <strong>Anoos Institute</strong>, 
                equipping her with advanced techniques in HD and Airbrush makeup.
              </p>
              <p className="text-lg text-ink/70 leading-relaxed">
                Her services are highly personalized, offering both studio appointments and home service 
                across Hyderabad for convenience.
              </p>
            </div>

            <div className="bg-white p-12 rounded-[60px] border border-primary/10 shadow-sm flex flex-col gap-8">
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary">Philosophy</h4>
              <p className="font-display text-4xl leading-tight">
                "Enhancing beauty — <span className="italic text-primary">not hiding it.</span>"
              </p>
              <div className="flex flex-col gap-4 mt-4">
                {WHY_CHOOSE_US.map((point, i) => (
                  <div key={i} className="flex gap-4 items-center">
                    <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-[10px] font-bold text-primary">
                      {i + 1}
                    </div>
                    <span className="text-sm font-semibold text-ink/80">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-12">
            <div className="relative aspect-[4/5] arch-frame overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1594465919760-441fe5908ab0?auto=format&fit=crop&q=80&w=800" 
                alt="Professional Artistry" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="flex flex-col gap-4">
                <span className="text-4xl font-display text-primary">5.0</span>
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-40">Google Rating</p>
              </div>
              <div className="flex flex-col gap-4">
                <span className="text-4xl font-display text-primary">100%</span>
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-40">Client Love</p>
              </div>
            </div>

            <div className="p-10 bg-ink text-cream rounded-[40px] flex flex-col gap-8">
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary">Location</h4>
              <p className="text-lg leading-relaxed opacity-70">
                Operating in {BUSINESS_INFO.serviceArea}
              </p>
              <div className="flex flex-col gap-2">
                <p className="text-xs font-bold uppercase tracking-widest opacity-40">Main Studio</p>
                <p className="text-sm">{BUSINESS_INFO.address.split(',').slice(0, 4).join(',')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
