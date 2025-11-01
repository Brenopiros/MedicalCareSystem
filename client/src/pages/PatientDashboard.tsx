import { Calendar, MessageSquare, FileText, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import StatCard from "@/components/dashboard/StatCard";
import AppointmentCard from "@/components/dashboard/AppointmentCard";
import PatientRecord from "@/components/dashboard/PatientRecord";
import drAvatar1 from "@assets/generated_images/Female_doctor_avatar_01909a66.png";
import drAvatar2 from "@assets/generated_images/Male_doctor_avatar_ba6227d1.png";

export default function PatientDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Patient Dashboard</h1>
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
          <h2 className="text-3xl font-bold mb-2">Welcome back, John!</h2>
          <p className="text-muted-foreground">Here's your health overview</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            title="Upcoming Appointments"
            value="3"
            icon={Calendar}
          />
          <StatCard
            title="Unread Messages"
            value="2"
            icon={MessageSquare}
          />
          <StatCard
            title="Medical Records"
            value="12"
            icon={FileText}
          />
          <StatCard
            title="Next Appointment"
            value="2 days"
            icon={Clock}
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-semibold">Upcoming Appointments</h3>
              <Button variant="outline" data-testid="button-book-appointment">Book New</Button>
            </div>
            <AppointmentCard
              doctorName="Dr. Sarah Johnson"
              doctorAvatar={drAvatar1}
              date="Nov 15, 2025"
              time="10:30 AM"
              status="confirmed"
              type="General Checkup"
              userType="patient"
            />
            <AppointmentCard
              doctorName="Dr. Michael Chen"
              doctorAvatar={drAvatar2}
              date="Nov 18, 2025"
              time="2:00 PM"
              status="confirmed"
              type="Follow-up Consultation"
              userType="patient"
            />
            <AppointmentCard
              doctorName="Dr. Emily Rodriguez"
              date="Nov 20, 2025"
              time="11:00 AM"
              status="pending"
              type="Cardiology Consultation"
              userType="patient"
            />
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">Quick Actions</h3>
            <Card className="p-6 space-y-3">
              <Button className="w-full justify-start" variant="outline" data-testid="button-schedule">
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Appointment
              </Button>
              <Button className="w-full justify-start" variant="outline" data-testid="button-messages">
                <MessageSquare className="w-4 h-4 mr-2" />
                Message Doctor
              </Button>
              <Button className="w-full justify-start" variant="outline" data-testid="button-records">
                <FileText className="w-4 h-4 mr-2" />
                View Records
              </Button>
            </Card>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-semibold">Recent Medical Records</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <PatientRecord
              title="Annual Physical Examination"
              date="Nov 10, 2025"
              doctor="Sarah Johnson"
              category="Consultation"
              notes="Patient in good health. All vitals normal."
            />
            <PatientRecord
              title="Blood Test Results"
              date="Nov 8, 2025"
              doctor="Michael Chen"
              category="Lab Results"
              notes="All values within normal range."
            />
          </div>
        </div>
      </main>
    </div>
  );
}
