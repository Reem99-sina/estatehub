"use client";

import { PropertiesParams } from "@/type/property";
import { createContext, useContext, useState, ReactNode } from "react";


interface FilterContextType {
  filters: PropertiesParams;
  setFilters: React.Dispatch<React.SetStateAction<PropertiesParams>>;
}

const FilterContext = createContext<FilterContextType | null>(null);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<PropertiesParams>({
    city: "",
    purpose: "",
    category: "",
    sort: "newest",
  });

  return (
    <FilterContext.Provider value={{ filters, setFilters }}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilter() {
  const context = useContext(FilterContext);

  if (!context) {
    throw new Error("useFilter must be used inside FilterProvider");
  }

  return context;
}