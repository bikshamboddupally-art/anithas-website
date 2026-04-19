/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { SERVICES } from "../constants";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";

export default function Services() {
  return (
    <div className="pt-40 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-6"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary">Master Artistry</span>
            <h1 className="text-6xl md:text-9xl font-display font-medium tracking-tighter leading-[0.8] mb-8">
              OUR <br /> 
              <span className="italic">Specialties.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-ink/60 text-lg md:text-xl font-light leading-relaxed">
              From high-definition bridal transformations to elegant party styling, we offer a comprehensive range of beauty services tailored for your most significant moments.
            </p>
          </motion.div>
        </header>

        <div className="flex flex-col gap-40">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-20 items-center ${
                index % 2 !== 0 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className={`${index % 2 !== 0 ? "lg:order-2" : ""}`}>
                <div className="relative group">
                  <div className="aspect-[4/5] overflow-hidden arch-frame shadow-2xl">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute -z-10 -bottom-10 -left-10 w-1/2 h-1/2 bg-primary/10 rounded-full blur-3xl" />
                </div>
              </div>

              <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-6">
                  <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary">0{index + 1}</span>
                  <h2 className="text-5xl md:text-7xl font-display tracking-tight leading-none">{service.title}</h2>
                  <p className="text-xl text-ink/60 leading-relaxed font-light">{service.description}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feature: string, fIndex: number) => (
                    <div key={fIndex} className="flex gap-4 items-center p-6 rounded-3xl bg-white border border-secondary/20 shadow-sm">
                      <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-primary">
                        <Check size={14} />
                      </div>
                      <span className="text-sm font-semibold text-ink/80">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/contact"
                  className="btn-editorial-primary self-start"
                >
                  Book this Service
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Home Service Banner */}
        <section className="mt-60 p-20 bg-ink text-cream rounded-[80px] text-center relative overflow-hidden">
          <div className="relative z-10 flex flex-col items-center gap-12">
            <h2 className="text-4xl md:text-7xl font-display leading-[0.9]">
              Home & Venue <br />
              <span className="italic text-primary">Services Available</span>
            </h2>
            <p className="max-w-2xl text-cream/70 text-lg">
              We bring the salon experience to your doorstep or wedding venue. Providing high-quality professional beauty services in the comfort of your own space across Hyderabad.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a href={`tel:${SERVICES[0].id}`} className="text-xs uppercase tracking-[0.2em] font-bold border-b-2 border-primary pb-2">
                Nagole • Bandlaguda • LB Nagar
              </a>
              <a href={`tel:${SERVICES[0].id}`} className="text-xs uppercase tracking-[0.2em] font-bold border-b-2 border-primary pb-2">
                Uppal • Entire Hyderabad
              </a>
            </div>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-br from-primary/20 to-transparent opacity-50" />
        </section>
      </div>
    </div>
  );
}
