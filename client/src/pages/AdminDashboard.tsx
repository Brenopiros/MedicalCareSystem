import { Users, Calendar, Activity, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import StatCard from "@/components/dashboard/StatCard";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const recentUsers = [
  { name: "Dr. Sarah Johnson", role: "Doctor", status: "active", joined: "Nov 10, 2025" },
  { name: "John Smith", role: "Patient", status: "active", joined: "Nov 12, 2025" },
  { name: "Dr. Michael Chen", role: "Doctor", status: "active", joined: "Nov 11, 2025" },
  { name: "Maria Garcia", role: "Patient", status: "pending", joined: "Nov 13, 2025" },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" data-testid="button-notifications">
              <span className="sr-only">Notifications</span>
              🔔
            </Button>
            <Button variant="ghost" data-testid="button-profile">Profile</Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">System Overview</h2>
          <p className="text-muted-foreground">Monitor and manage your clinic platform</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            title="Total Users"
            value="2,547"
            icon={Users}
            trend={{ value: "18% from last month", positive: true }}
          />
          <StatCard
            title="Appointments Today"
            value="156"
            icon={Calendar}
            trend={{ value: "12% from yesterday", positive: true }}
          />
          <StatCard
            title="Active Doctors"
            value="89"
            icon={Activity}
            trend={{ value: "5% from last month", positive: true }}
          />
          <StatCard
            title="Platform Revenue"
            value="$24.8k"
            icon={TrendingUp}
            trend={{ value: "22% from last month", positive: true }}
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <Card className="lg:col-span-2 p-6">
            <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3 pb-4 border-b">
                <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0">
                  <Users className="w-4 h-4 text-green-600 dark:text-green-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">New doctor registered</p>
                  <p className="text-xs text-muted-foreground">Dr. Sarah Johnson joined the platform</p>
                  <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3 pb-4 border-b">
                <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Appointment milestone reached</p>
                  <p className="text-xs text-muted-foreground">1000th appointment completed this month</p>
                  <p className="text-xs text-muted-foreground mt-1">5 hours ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                  <Activity className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">System update completed</p>
                  <p className="text-xs text-muted-foreground">Platform upgraded to v2.1.0</p>
                  <p className="text-xs text-muted-foreground mt-1">1 day ago</p>
                </div>
              </div>
            </div>
          </Card>

          <div className="space-y-4">
            <Card className="p-6">
              <h4 className="font-semibold mb-4">Quick Stats</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Patient Satisfaction</span>
                  <span className="font-semibold">94%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Avg. Response Time</span>
                  <span className="font-semibold">12 min</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Completed Appointments</span>
                  <span className="font-semibold">1,247</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h4 className="font-semibold mb-3">System Actions</h4>
              <div className="space-y-2">
                <Button className="w-full justify-start" variant="outline" size="sm" data-testid="button-manage-users">
                  Manage Users
                </Button>
                <Button className="w-full justify-start" variant="outline" size="sm" data-testid="button-view-reports">
                  View Reports
                </Button>
                <Button className="w-full justify-start" variant="outline" size="sm" data-testid="button-settings">
                  Settings
                </Button>
              </div>
            </Card>
          </div>
        </div>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold">Recent Users</h3>
            <Button variant="outline" size="sm" data-testid="button-view-all-users">View All</Button>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentUsers.map((user, index) => (
                <TableRow key={index} data-testid={`user-row-${index}`}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.role}</TableCell>
                  <TableCell>
                    <Badge className={user.status === "active" 
                      ? "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20 border"
                      : "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20 border"
                    }>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{user.joined}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" data-testid={`button-view-user-${index}`}>View</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </main>
    </div>
  );
}
