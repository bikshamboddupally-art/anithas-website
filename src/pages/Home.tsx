/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { BUSINESS_INFO, SERVICES, TESTIMONIALS, WHY_CHOOSE_US } from "../constants";
import { Service, Testimonial } from "../types";
import { BeforeAfterSlider, ServiceCard, TestimonialCard } from "../components/UI";

import { ContainerScroll } from "../components/ui/container-scroll-animation";

import { AuroraBackground } from "../components/ui/aurora-background";
import { AnimatedHero } from "../components/ui/animated-hero";

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section - Aurora Animated Spotlight */}
      <section className="relative min-h-screen">
        <AuroraBackground>
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center justify-center pt-24">
            <AnimatedHero />
            
             <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 1.2, ease: "easeOut" }}
               className="hidden lg:flex justify-center items-center relative py-10 pr-20"
             >
               <div className="relative w-[400px] h-[550px] arch-frame overflow-hidden shadow-2xl bg-secondary/10 border border-primary/20">
                  <img 
                   src="https://images.unsplash.com/photo-1594465919760-441fe5908ab0?auto=format&fit=crop&q=80&w=800" 
                   alt="Traditional Celebration Makeup" 
                   className="w-full h-full object-cover"
                   referrerPolicy="no-referrer"
                 />
               </div>
              
              <div className="absolute -bottom-10 right-10 bg-white w-40 h-40 rounded-full flex flex-col items-center justify-center shadow-2xl border border-secondary/30 z-10">
                <span className="text-4xl font-bold text-accent tracking-tighter">5.0</span>
                <p className="text-[10px] uppercase tracking-[2px] font-bold text-center leading-tight">Google Rated<br />Artist</p>
              </div>
            </motion.div>
          </div>
        </AuroraBackground>
      </section>

      {/* About Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary">The Artist</span>
            <h2 className="text-5xl md:text-7xl font-display leading-[0.9] tracking-tight text-ink">
              Passionate about <br />
              <span className="italic">Every Detail.</span>
            </h2>
            <p className="text-ink/60 leading-relaxed text-lg">
              Anitha is a professional makeup artist and beauty specialist based in Nagole, Hyderabad. 
              Trained at the prestigious <strong>Anoos Institute</strong>, she brings years of experience 
              in creating radiant, long-lasting looks that enhance your natural features.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-4">
              {WHY_CHOOSE_US.slice(0, 4).map((point, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span className="text-sm font-semibold text-ink/80">{point}</span>
                </div>
              ))}
            </div>
            <Link to="/about" className="flex items-center gap-4 text-xs uppercase tracking-widest font-black mt-4 hover:text-primary transition-colors">
              Read My Story <ArrowRight size={16} />
            </Link>
          </motion.div>

           <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="relative"
           >
             <BeforeAfterSlider 
               before="https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&q=80&w=800"
               after="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=800"
             />
             <div className="absolute -bottom-10 -right-10 w-2/3 h-[120%] bg-secondary/30 -z-10 rounded-[60px] translate-y-10" />
           </motion.div>
        </div>
      </section>

       {/* Luxury Scroll Lookbook Section */}
       <section className="bg-cream/50 overflow-visible">
         <ContainerScroll
           titleComponent={
             <div className="flex flex-col gap-4">
               <span className="text-[10px] uppercase tracking-[0.6em] font-bold text-accent">Bridal Lookbook</span>
               <h1 className="text-5xl md:text-8xl font-display tracking-tight text-ink leading-[0.8]">
                 Timeless <br />
                 <span className="italic text-primary">Elegance</span>
               </h1>
             </div>
           }
         >
            <img
              src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1200"
              alt="Luxury Bridal Model Portrait"
              className="absolute inset-0 w-full h-full object-cover rounded-2xl shadow-2xl"
              referrerPolicy="no-referrer"
              draggable={false}
            />
         </ContainerScroll>
       </section>

      {/* Services Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
            <div className="flex flex-col gap-6">
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary">Our Expertise</span>
              <h2 className="text-5xl md:text-7xl font-display leading-[0.9] tracking-tight">
                Curated <br /> 
                <span className="italic">Services.</span>
              </h2>
            </div>
            <p className="max-w-sm text-ink/50 text-sm leading-relaxed mb-4">
              Each service is tailored to your unique skin type and style preferences, using only high-end professional products.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
            {SERVICES.slice(0, 3).map((service) => (
              // @ts-ignore
              <ServiceCard key={service.id} service={service as Service} />
            ))}
          </div>

          <div className="mt-20 text-center">
            <Link to="/services" className="btn-editorial-secondary inline-block">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary mb-6 block">Reflections</span>
            <h2 className="text-5xl md:text-7xl font-display leading-[0.9] tracking-tight">
              Client <span className="italic">Praises.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                {/* @ts-ignore */}
                <TestimonialCard testimonial={t as Testimonial} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

       {/* Contact CTA */}
       <section className="py-40 px-6 relative overflow-hidden">
         <div className="absolute inset-0 z-0">
           <img 
             src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800" 
             alt="Contact Backdrop" 
             className="w-full h-full object-cover opacity-20"
             referrerPolicy="no-referrer"
           />
         </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-6xl md:text-9xl font-display leading-[0.8] mb-12">
            Ready for your <br />
            <span className="italic text-primary">Glow up?</span>
          </h2>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <Link
              to="/contact"
              className="btn-editorial-primary"
            >
              Start Free Consultation
            </Link>
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}`}
              className="btn-editorial-secondary"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
