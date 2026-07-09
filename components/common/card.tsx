import { ReactNode } from "react";

type Props = {
  title: string;
  value: string | number;
  icon?: ReactNode;
};

export default function StatsCard({ title, value, icon }: Props) {
  return (
    <div
      className="
        w-full
        p-4 rounded-xl
        bg-white/10
        shadow-md
        hover:scale-[1.02]
        transition
        backdrop-blur-xl
      "
    >
      <div className="flex items-center justify-between">
        <p className="text-sm ">{title}</p>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-blue-500 mt-1">{value}</h3>
    </div>
  );
}
