import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { EventsTable } from "@/components/events/EventsTable";
import { EventChart } from "@/components/analytics/EventChart";
import { CalendarDays, Users, TrendingUp, Award } from "lucide-react";

const Index = () => {
  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total Events"
            value="24"
            icon={<CalendarDays className="h-4 w-4" />}
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="Active Students"
            value="1,234"
            icon={<Users className="h-4 w-4" />}
            trend={{ value: 8, isPositive: true }}
          />
          <StatsCard
            title="Event Attendance"
            value="87%"
            icon={<TrendingUp className="h-4 w-4" />}
            trend={{ value: 5, isPositive: true }}
          />
          <StatsCard
            title="Avg Rating"
            value="4.6"
            icon={<Award className="h-4 w-4" />}
            trend={{ value: 3, isPositive: true }}
          />
        </div>

        {/* Charts and Tables */}
        <div className="grid gap-6 lg:grid-cols-3">
          <EventChart />
          <div className="lg:col-span-1">
            <StatsCard
              title="Quick Stats"
              value="This Week"
              icon={<TrendingUp className="h-4 w-4" />}
              className="h-full"
            />
          </div>
        </div>

        {/* Events Table */}
        <EventsTable />
      </div>
    </DashboardLayout>
  );
};

export default Index;
