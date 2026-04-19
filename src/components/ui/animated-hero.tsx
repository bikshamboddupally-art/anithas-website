/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, PhoneCall } from "lucide-react";
import { Button } from "./button";
import { Link } from "react-router-dom";
import { BUSINESS_INFO } from "../../constants";

export function AnimatedHero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["Radiant", "Timeless", "Exquisite", "Flawless", "Elegant"],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <div className="w-full relative z-10">
      <div className="container mx-auto px-6">
        <div className="flex gap-8 pb-32 pt-32 lg:pb-40 lg:pt-40 items-center justify-center flex-col">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link to="/about">
              <Button variant="secondary" size="sm" className="gap-4 text-[9px] h-10 px-6">
                Certified Professional Artist <MoveRight className="w-3 h-3 text-accent" />
              </Button>
            </Link>
          </motion.div>
          
          <div className="flex gap-6 flex-col">
            <h1 className="text-4xl md:text-8xl max-w-4xl tracking-tighter text-center font-display leading-[0.85]">
              <span className="text-ink">Your bridal look should be</span>
              <span className="relative flex w-full justify-center overflow-hidden text-center h-[1.3em] md:h-[1.1em] py-2">
                &nbsp;
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className="absolute font-normal italic text-primary"
                    initial={{ opacity: 0, y: "100" }}
                    transition={{ type: "spring", stiffness: 50, damping: 15 }}
                    animate={
                      titleNumber === index
                        ? {
                            y: 0,
                            opacity: 1,
                          }
                        : {
                            y: titleNumber > index ? -150 : 150,
                            opacity: 0,
                          }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
            </h1>

            <motion.p 
              className="text-base md:text-xl leading-relaxed tracking-tight text-ink/60 max-w-2xl text-center mx-auto px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              Anitha transforms your natural beauty into a masterpiece with premium bridal 
              and party makeup services. Experience high-definition artistry tailored 
              exclusively for your most precious moments.
            </motion.p>
          </div>
          
          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-6 w-full max-w-lg mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Link to="/contact" className="w-full sm:w-auto min-w-[200px]">
              <Button size="lg" className="w-full h-14 flex items-center justify-center gap-2" variant="default">
                Book Appointment <MoveRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/contact" className="w-full sm:w-auto min-w-[200px]">
              <Button size="lg" className="w-full h-14 group flex items-center justify-center gap-2" variant="outline">
                Reserve Date <PhoneCall className="w-4 h-4 group-hover:scale-110 transition-transform text-accent" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
