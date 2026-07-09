"use client";

import { createContext, useContext, useState, ReactNode } from "react";


interface ModalContextType {
  modalType: "booking" | "review" | null;
  setModalType: React.Dispatch<React.SetStateAction<"booking" | "review" | null>>;
}

const ModalContext = createContext<ModalContextType | null>(null);

export function ModalProvider({ children }: { children: ReactNode }) {
    const [modalType, setModalType] = useState<"booking" | "review" | null>(null);

  return (
    <ModalContext.Provider value={{ modalType, setModalType }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);

  if (!context) {
    throw new Error("useFilter must be used inside FilterProvider");
  }

  return context;
}