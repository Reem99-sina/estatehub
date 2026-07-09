"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  AreaChart,
  Area,
  Legend,
  LabelList,
} from "recharts";

type ChartType = "line" | "bar" | "area";

type ChartProps = {
  title: string;
  description?: string;
  data: any[];
  type?: ChartType;
  xKey: string;
  dataKey: string;
  color?: string;
};

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border bg-white p-3 shadow-xl dark:border-zinc-700 dark:bg-zinc-900">
      <p className="font-semibold">{label}</p>

      <p className="text-sm text-blue-600">
        {payload[0].name}: <strong>{payload[0].value}</strong>
      </p>
    </div>
  );
}

export default function Chart({
  title,
  description,
  data,
  type = "line",
  xKey,
  dataKey,
  color = "#3b82f6",
}: ChartProps) {
  if (!data.length) {
    return (
      <div className="flex h-95 items-center justify-center rounded-2xl border bg-white dark:bg-zinc-900">
        <p className="text-gray-500">No data available.</p>
      </div>
    );
  }

  const commonProps = {
    data,
    margin: {
      top: 20,
      right: 30,
      left: 20,
      bottom: 20,
    },
  };

  const renderChart = () => {
    switch (type) {
      case "bar":
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="4 4" opacity={0.3} />

            <XAxis
              dataKey={xKey}
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip content={<CustomTooltip />} />

            <Legend />

            <Bar
              dataKey={dataKey}
              name={title}
              fill={color}
              radius={[8, 8, 0, 0]}
              animationDuration={900}
            >
              <LabelList position="top" />
            </Bar>
          </BarChart>
        );

      case "area":
        return (
          <AreaChart {...commonProps}>
            <defs>
              <linearGradient id="gradient">
                <stop offset="0%" stopColor={color} stopOpacity={0.6} />
                <stop offset="100%" stopColor={color} stopOpacity={0.05} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="4 4" opacity={0.3} />

            <XAxis
              dataKey={xKey}
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip content={<CustomTooltip />} />

            <Legend />

            <Area
              type="monotone"
              dataKey={dataKey}
              name={title}
              stroke={color}
              strokeWidth={3}
              fill="url(#gradient)"
              animationDuration={900}
            />
          </AreaChart>
        );

      default:
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="4 4" opacity={0.3} />

            <XAxis
              dataKey={xKey}
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip content={<CustomTooltip />} />

            <Legend />

            <Line
              type="monotone"
              dataKey={dataKey}
              name={title}
              stroke={color}
              strokeWidth={3}
              dot={{ r: 5 }}
              activeDot={{ r: 8 }}
              animationDuration={900}
            >
              <LabelList position="top" />
            </Line>
          </LineChart>
        );
    }
  };

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-white">{title}</h2>

        {description && (
          <p className="mt-1 text-sm text-gray-500">{description}</p>
        )}
      </div>

      <div className="h-90">
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>
    </div>
  );
}