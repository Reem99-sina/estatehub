export interface DashboardData {
  users: number;
  agents: number;
  properties: number;
  bookings: number;
  revenue: number;
  pendingProperties: number;
}

export interface adminDashboard<T> {
  success: boolean;
  data: T;
}

export interface DashboardAnalytics {
  totalRevenue: number;
  propertyViews: number;
  monthlyRevenue: MonthlyRevenue[];
  monthlyBookings: MonthlyBooking[];
  userGrowth: UserGrowth[];
  topAgents: TopAgent[];
  topProperties: TopProperty[];
}

export interface MonthlyRevenue {
  _id: {
    year: number;
    month: number;
  };
  revenue: number;
}

export interface MonthlyBooking {
  _id: {
    year: number;
    month: number;
  };
  total: number;
}

export interface UserGrowth {
  _id: {
    year: number;
    month: number;
  };
  users: number;
}

export interface TopAgent {
  _id: string;
  name: string;
  email: string;
  revenue: number;
  bookings: number;
}

export interface TopProperty {
  _id: string;
  title: string;
  owner: {
    _id: string;
    name: string;
    email: string;
  };
}