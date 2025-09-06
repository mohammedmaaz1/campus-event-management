import { StatsCard } from "@/components/dashboard/StatsCard";
import { Users, UserCheck, Trophy, GraduationCap } from "lucide-react";

export const StudentsStats = () => {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatsCard
        title="Total Students"
        value="1,234"
        icon={<Users className="h-4 w-4" />}
        trend={{ value: 8, isPositive: true }}
      />
      <StatsCard
        title="Active This Month"
        value="892"
        icon={<UserCheck className="h-4 w-4" />}
        trend={{ value: 12, isPositive: true }}
      />
      <StatsCard
        title="Top Performers"
        value="156"
        icon={<Trophy className="h-4 w-4" />}
        trend={{ value: 5, isPositive: true }}
      />
      <StatsCard
        title="Avg Events/Student"
        value="3.2"
        icon={<GraduationCap className="h-4 w-4" />}
        trend={{ value: 7, isPositive: true }}
      />
    </div>
  );
};