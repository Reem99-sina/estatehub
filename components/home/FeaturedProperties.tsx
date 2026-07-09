"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { PropertyCard } from "./propertyCard";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, Variants } from "framer-motion";
import {  useProperties } from "@/action/properties";
import { useFilter } from "@/hooks/useFilter";
import { EmptySection, PropertyCardSkeleton } from "./loadingProperty";

export const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export const cardVariants:Variants = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.95,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};



export function FeaturedProperties() {
  const { filters } = useFilter();

  const { data: propertiesData, isLoading } = useProperties(filters);

 
  return (
    <section className="py-24 bg-linear-30 from-black to-gray-700 w-full rounded-t-4xl">
      {isLoading ? (
        <PropertyCardSkeleton />
      ) : propertiesData?.data?.length === 0 ? (
        <EmptySection />
      ) : (
        <div className=" mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex justify-between items-end mb-12"
          >
            <div>
              <p className="text-blue-500 font-semibold">Featured</p>

              <h2 className="text-5xl font-bold text-white">
                Featured Properties
              </h2>
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <button className="custom-prev absolute right-20 top-0 z-10  rounded-full bg-white/20 p-3 backdrop-blur hover:bg-white/30">
              <ChevronLeft />
            </button>

            <button className="custom-next absolute right-5 top-0 z-10  rounded-full bg-white/20 p-3 backdrop-blur hover:bg-white/30">
              <ChevronRight />
            </button>

            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              navigation={{
                prevEl: ".custom-prev",
                nextEl: ".custom-next",
              }}
              pagination={{ clickable: true }}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
                enabled: false,
              }}
              spaceBetween={30}
              breakpoints={{
                320: { slidesPerView: 1 },
                640: { slidesPerView: 1.2 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 4 },
              }}
            >
              {propertiesData?.data?.map((property) => (
                <SwiperSlide key={property._id}>
                  <motion.div
                    variants={cardVariants}
                    whileHover={{
                      y: -10,
                      transition: { duration: 0.25 },
                    }}
                  >
                    <PropertyCard property={property} />
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </div>
      )}
    </section>
  );
}
