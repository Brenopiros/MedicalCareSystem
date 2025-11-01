import { Calendar, Users, MessageSquare, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import StatCard from "@/components/dashboard/StatCard";
import AppointmentCard from "@/components/dashboard/AppointmentCard";

export default function DoctorDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Doctor Dashboard</h1>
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
          <h2 className="text-3xl font-bold mb-2">Good morning, Dr. Johnson!</h2>
          <p className="text-muted-foreground">You have 8 appointments today</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            title="Today's Appointments"
            value="8"
            icon={Calendar}
          />
          <StatCard
            title="Total Patients"
            value="127"
            icon={Users}
            trend={{ value: "12% from last month", positive: true }}
          />
          <StatCard
            title="Pending Messages"
            value="5"
            icon={MessageSquare}
          />
          <StatCard
            title="Consultations (Week)"
            value="34"
            icon={Activity}
            trend={{ value: "8% from last week", positive: true }}
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-semibold">Today's Schedule</h3>
              <Button variant="outline" data-testid="button-view-calendar">View Full Calendar</Button>
            </div>
            <AppointmentCard
              patientName="John Smith"
              date="Nov 13, 2025"
              time="9:00 AM"
              status="confirmed"
              type="General Checkup"
              userType="doctor"
            />
            <AppointmentCard
              patientName="Maria Garcia"
              date="Nov 13, 2025"
              time="10:30 AM"
              status="confirmed"
              type="Follow-up Consultation"
              userType="doctor"
            />
            <AppointmentCard
              patientName="Robert Wilson"
              date="Nov 13, 2025"
              time="11:30 AM"
              status="pending"
              type="Initial Consultation"
              userType="doctor"
            />
            <AppointmentCard
              patientName="Lisa Anderson"
              date="Nov 13, 2025"
              time="2:00 PM"
              status="confirmed"
              type="Annual Physical"
              userType="doctor"
            />
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">Quick Actions</h3>
            <Card className="p-6 space-y-3">
              <Button className="w-full justify-start" variant="outline" data-testid="button-add-appointment">
                <Calendar className="w-4 h-4 mr-2" />
                Add Appointment
              </Button>
              <Button className="w-full justify-start" variant="outline" data-testid="button-patient-records">
                <Users className="w-4 h-4 mr-2" />
                Patient Records
              </Button>
              <Button className="w-full justify-start" variant="outline" data-testid="button-write-prescription">
                <Activity className="w-4 h-4 mr-2" />
                Write Prescription
              </Button>
              <Button className="w-full justify-start" variant="outline" data-testid="button-messages-doctor">
                <MessageSquare className="w-4 h-4 mr-2" />
                Messages
              </Button>
            </Card>

            <Card className="p-6">
              <h4 className="font-semibold mb-3">Availability Status</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Today</span>
                  <span className="text-green-600 dark:text-green-400 font-medium">Available</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tomorrow</span>
                  <span className="text-green-600 dark:text-green-400 font-medium">Available</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">This Week</span>
                  <span className="font-medium">12 slots open</span>
                </div>
              </div>
              <Button className="w-full mt-4" variant="outline" size="sm" data-testid="button-manage-availability">
                Manage Availability
              </Button>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
