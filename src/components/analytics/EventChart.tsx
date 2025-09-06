import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp } from "lucide-react";

const chartData = [
  { month: "Jan", events: 12, registrations: 450 },
  { month: "Feb", events: 15, registrations: 580 },
  { month: "Mar", events: 18, registrations: 720 },
  { month: "Apr", events: 22, registrations: 890 },
  { month: "May", events: 20, registrations: 810 },
  { month: "Jun", events: 25, registrations: 950 },
];

export const EventChart = () => {
  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Event Activity Overview
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis 
              dataKey="month" 
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                boxShadow: '0 4px 12px hsl(var(--foreground) / 0.1)'
              }}
            />
            <Bar 
              dataKey="registrations" 
              fill="hsl(var(--primary))"
              radius={[4, 4, 0, 0]}
              name="Registrations"
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};