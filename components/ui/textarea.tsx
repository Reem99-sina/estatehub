import {  JSX, TextareaHTMLAttributes } from "react";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
  icon?: JSX.Element;
};

export function Textarea({
  className = "",
  label,
  error,
  id,
  ...props
}: TextareaProps) {
  return (
    <div className="w-full flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className="text-lg text-white font-bold">
          {label}
        </label>
      )}

      <textarea
        id={id}
        {...props}
        className={`
          w-full
          px-4 py-2.5
          rounded-lg
          border-2
          ${error ? "border-red-500" : "border-white"}
          text-white
          placeholder:text-slate-500
          focus:outline-none
          focus:ring-2
          focus:ring-background/30
          transition-all
          ${className}
        `}
      />

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
