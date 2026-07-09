import React, { ReactElement } from "react";
import Button from "../ui/button";

type ModalProps = {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: ReactElement;
};

const CustomModal = ({ isOpen, title, onClose, children }: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className=" rounded-xl shadow-lg w-full max-w-3xl p-6 relative   bg-white/10 dark:bg-black/30 backdrop-blur-xl">
        <Button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500"
        >
          ✕
        </Button>

        <h2 className="text-xl text-white font-semibold mb-4">{title}</h2>

        {children}
      </div>
    </div>
  );
};

export default CustomModal;
