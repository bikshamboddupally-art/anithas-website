/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";

import { Service, Testimonial } from "../types";

export function BeforeAfterSlider({ before, after }: { before: string; after: string }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = "touches" in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const relativeX = x - rect.left;
    const percentage = Math.max(0.01, Math.min(100, (relativeX / rect.width) * 100));
    setSliderPosition(percentage);
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl cursor-col-resize select-none"
      onMouseMove={handleMove}
      onTouchMove={handleMove}
    >
      {/* After image (background) */}
      <img
        src={after}
        alt="After Makeup"
        className="absolute inset-0 w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      
      {/* Before image (foreground clip) */}
      <div 
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={before}
          alt="Before Makeup"
          className="absolute inset-0 h-full object-cover"
          style={{ width: `${100 * (100 / sliderPosition)}%` }}
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Handle */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white shadow-xl z-10"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-2xl border-4 border-primary/20">
          <div className="flex gap-0.5">
            <div className="w-1 h-3 bg-primary rounded-full" />
            <div className="w-1 h-3 bg-primary rounded-full" />
          </div>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute bottom-4 left-4 bg-ink/40 backdrop-blur-md px-3 py-1 rounded-full text-[10px] uppercase font-bold text-white tracking-widest pointer-events-none">
        Before
      </div>
      <div className="absolute bottom-4 right-4 bg-ink/40 backdrop-blur-md px-3 py-1 rounded-full text-[10px] uppercase font-bold text-white tracking-widest pointer-events-none">
        After
      </div>
    </div>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden arch-frame mb-8">
        <img 
          src={service.image} 
          alt={service.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
          <Link 
            to="/contact" 
            className="w-full bg-cream py-4 rounded-none text-ink text-center text-[10px] uppercase tracking-widest font-black"
          >
            Book Session
          </Link>
        </div>
      </div>
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-2">
          <h3 className="text-2xl font-display">{service.title}</h3>
          <p className="text-ink/50 text-xs leading-relaxed max-w-[250px]">{service.description}</p>
        </div>
        <div className="w-10 h-10 rounded-full border border-ink/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-cream transition-all">
          <ArrowRight size={18} />
        </div>
      </div>
    </motion.div>
  );
}

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="bg-white p-10 rounded-[40px] shadow-sm border border-primary/5 flex flex-col gap-6 h-full">
      <div className="flex gap-1 text-accent">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={14} fill="currentColor" />
        ))}
      </div>
      <p className="text-xl font-display leading-relaxed italic text-ink/80">
        "{testimonial.text}"
      </p>
      <div className="flex items-center gap-4 mt-auto">
        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary font-bold">
          {testimonial.name[0]}
        </div>
        <div>
          <h5 className="font-bold text-sm tracking-tight">{testimonial.name}</h5>
          <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Verified Client</p>
        </div>
      </div>
    </div>
  );
}
