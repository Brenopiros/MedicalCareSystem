import StatCard from '../dashboard/StatCard'
import { Calendar, Users, MessageSquare, TrendingUp } from "lucide-react";

export default function StatCardExample() {
  return (
    <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
      <StatCard
        title="Total Appointments"
        value="127"
        icon={Calendar}
        trend={{ value: "12% from last month", positive: true }}
      />
      <StatCard
        title="Active Patients"
        value="89"
        icon={Users}
        trend={{ value: "8% from last month", positive: true }}
      />
      <StatCard
        title="Messages"
        value="24"
        icon={MessageSquare}
      />
      <StatCard
        title="Revenue"
        value="$12.4k"
        icon={TrendingUp}
        trend={{ value: "18% from last month", positive: true }}
      />
    </div>
  )
}
