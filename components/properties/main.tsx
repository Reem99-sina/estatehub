"use client";
import { useProperties } from "@/action/properties";
import { FilterComponent } from "../ui/filter";
import { motion } from "framer-motion";
import { useFilter } from "@/hooks/useFilter";
import { EmptySection, PropertyCardSkeleton } from "../home/loadingProperty";
import { cardVariants, containerVariants } from "../home/FeaturedProperties";
import { PropertyCard } from "../home/propertyCard";
import { Pagination } from "../common/pagiation";

export function PropertiesMain() {
  const { filters, setFilters } = useFilter();
  const { data, isLoading } = useProperties(filters);

  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans">
      <div className="mt-10 rounded-3xl border border-white/20 bg-white/10 dark:bg-black/30 backdrop-blur-xl shadow-2xl  p-4 lg:p-5 relative -z-1">
        <FilterComponent />

        {isLoading ? (
          <PropertyCardSkeleton />
        ) : data?.data?.length === 0 ? (
          <EmptySection />
        ) : (
          <div className=" mx-auto px-6 relative">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-4">
                {data?.data?.map((property) => (
                  <motion.div
                    variants={cardVariants}
                    key={property?._id}
                    whileHover={{
                      y: -10,
                      transition: { duration: 0.25 },
                    }}
                  >
                    <PropertyCard property={property} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
        <Pagination
          page={data?.page}
          pages={data?.pages}
          onPageChange={(page) => {
            setFilters({ ...filters, page: page });
          }}
        />
      </div>
    </div>
  );
}
