"use client";

import { motion } from "framer-motion";
import { FilterComponent } from "../ui/filter";

export function Hero() {
  return (
    <section className="min-h-[60vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-1 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
            Find Your
            <span className="text-blue-600"> Dream Home</span>
          </h1>

          <p className="mt-6 text-lg text-white/80">
            Buy, rent, or sell properties with confidence.
          </p>
          <FilterComponent />
        </motion.div>

        <motion.img
          src="/hero-house.png"
          alt=""
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full"
        />
      </div>
    </section>
  );
}
