import AppointmentCard from '../dashboard/AppointmentCard'
import drAvatar from "@assets/generated_images/Female_doctor_avatar_01909a66.png";

export default function AppointmentCardExample() {
  return (
    <div className="p-6 space-y-4 max-w-2xl">
      <AppointmentCard
        doctorName="Dr. Sarah Johnson"
        doctorAvatar={drAvatar}
        date="Nov 15, 2025"
        time="10:30 AM"
        status="confirmed"
        type="General Checkup"
        userType="patient"
      />
      <AppointmentCard
        patientName="John Smith"
        date="Nov 16, 2025"
        time="2:00 PM"
        status="pending"
        type="Follow-up Consultation"
        userType="doctor"
      />
      <AppointmentCard
        doctorName="Dr. Michael Chen"
        date="Nov 10, 2025"
        time="9:00 AM"
        status="completed"
        type="Annual Physical"
        userType="patient"
      />
    </div>
  )
}
