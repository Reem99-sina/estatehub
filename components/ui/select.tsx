type option = {
  label: string;
  value: string;
};
type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  options: option[];
  label?: string;
};

export function SelectComponent({
  options,
  label,
  className,
  ...props
}: SelectProps) {
  return (
    <div>
      {label && (
        <label className="text-lg text-white font-bold">{label}</label>
      )}
      <select
        {...props}
        className={`
        w-full
        px-4 py-2.5
        rounded-xl
        
        border border-white/10
        text-white
        focus:outline-none
        focus:ring-2
        focus:ring-blue-500/30
        focus:border-blue-500
        transition-all
        ${className}
      `}
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className="bg-slate-900"
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
