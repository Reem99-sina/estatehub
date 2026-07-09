"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Home,
  Hotel,
  Landmark,
} from "lucide-react";

const categories = [
  {
    icon: Home,
    title: "Houses",
    total: "1,250+",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Building2,
    title: "Apartments",
    total: "850+",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Hotel,
    title: "Villas",
    total: "420+",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Landmark,
    title: "Commercial",
    total: "620+",
    color: "from-emerald-500 to-green-500",
  },
];

export function Categories() {
  return (
    <section className="relative z-20 -mt-20 px-6">
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="
            grid
            grid-cols-2
            lg:grid-cols-4
            gap-6
          "
        >
          {categories.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * .1,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-3xl
                  bg-white/10
                  backdrop-blur-2xl
                  border
                  border-white/20
                  p-8
                  shadow-2xl
                  cursor-pointer
                "
              >
                {/* Gradient Circle */}

                <div
                  className={`
                    absolute
                    -top-12
                    -right-12
                    h-32
                    w-32
                    rounded-full
                    bg-gradient-to-r
                    ${item.color}
                    opacity-20
                    group-hover:scale-150
                    transition
                    duration-700
                  `}
                />

                <div
                  className={`
                    h-16
                    w-16
                    rounded-2xl
                    bg-gradient-to-r
                    ${item.color}
                    flex
                    items-center
                    justify-center
                    shadow-lg
                  `}
                >
                  <Icon className="text-white" size={30} />
                </div>

                <h3 className="mt-8 text-2xl font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-2 text-white/60">
                  {item.total} Properties
                </p>

                <div className="mt-8 flex items-center gap-2 text-blue-400 font-medium">
                  Explore →
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}