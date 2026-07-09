"use client";

import { useGetChartAdmin, useGetDataAdmin } from "@/action/admin";
import Chart from "@/components/charts/RevenueChart";
import StatsCard from "@/components/common/card";
import {
  Users,
  UserCog,
  Building2,
  CalendarCheck,
  Clock3,
  DollarSign,
} from "lucide-react";

const statsConfig = {
  users: {
    title: "Customers",
    icon: <Users size={24} className="text-blue-500" />,
  },
  agents: {
    title: "Agents",
    icon: <UserCog size={24} className="text-violet-500" />,
  },
  properties: {
    title: "Properties",
    icon: <Building2 size={24} className="text-emerald-500" />,
  },
  bookings: {
    title: "Bookings",
    icon: <CalendarCheck size={24} className="text-orange-500" />,
  },
  pendingProperties: {
    title: "Pending Properties",
    icon: <Clock3 size={24} className="text-yellow-500" />,
  },
  revenue: {
    title: "Total Revenue",
    icon: <DollarSign size={24} className="text-green-500" />,
  },
} as const;

export default function AdminPage() {
  const { data } = useGetDataAdmin();
  const { data: dataAnalysis } = useGetChartAdmin();
 
  if (!data) return null;

  const revenue =
    dataAnalysis?.data.monthlyRevenue.map((item) => ({
      month: `${item._id.month}/${item._id.year}`,
      revenue: item.revenue,
    })) || [];

  const bookings =
    dataAnalysis?.data.monthlyBookings.map((item) => ({
      month: `${item._id.month}/${item._id.year}`,
      bookings: item.total,
    })) || [];

  const users =
    dataAnalysis?.data.userGrowth.map((item) => ({
      month: `${item._id.month}/${item._id.year}`,
      users: item.users,
    })) || [];

  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Object.entries(data.data).map(([key, value]) => {
          const config = statsConfig[key as keyof typeof statsConfig];

          if (!config) return null;

          return (
            <StatsCard
              key={key}
              title={config.title}
              value={value}
              icon={config.icon}
            />
          );
        })}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {revenue.length > 0 && (
          <Chart
            title="Monthly Revenue"
            type="line"
            data={revenue}
            xKey="month"
            dataKey="revenue"
            color="#10b981"
          />
        )}

        {bookings.length > 0 && (
          <Chart
            title="Monthly Bookings"
            type="bar"
            data={bookings}
            xKey="month"
            dataKey="bookings"
            color="#f97316"
          />
        )}

        {users.length > 0 && (
          <Chart
            title="User Growth"
            type="area"
            data={users}
            xKey="month"
            dataKey="users"
            color="#3b82f6"
          />
        )}
      </div>
    </div>
  );
}
