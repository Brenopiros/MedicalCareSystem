import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock } from "lucide-react";

interface AppointmentCardProps {
  patientName?: string;
  doctorName?: string;
  patientAvatar?: string;
  doctorAvatar?: string;
  date: string;
  time: string;
  status: "confirmed" | "pending" | "completed" | "cancelled";
  type: string;
  userType: "doctor" | "patient";
}

const statusColors = {
  confirmed: "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20",
  pending: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20",
  completed: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
  cancelled: "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20"
};

export default function AppointmentCard({
  patientName,
  doctorName,
  patientAvatar,
  doctorAvatar,
  date,
  time,
  status,
  type,
  userType
}: AppointmentCardProps) {
  const displayName = userType === "doctor" ? patientName : doctorName;
  const displayAvatar = userType === "doctor" ? patientAvatar : doctorAvatar;
  const initials = displayName?.split(" ").map(n => n[0]).join("") || "??";

  return (
    <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer hover-elevate" data-testid={`appointment-card-${status}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          <Avatar className="w-12 h-12">
            <AvatarImage src={displayAvatar} alt={displayName} />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-base truncate">{displayName}</h3>
            <p className="text-sm text-muted-foreground">{type}</p>
            
            <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{date}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span className="font-semibold tabular-nums">{time}</span>
              </div>
            </div>
          </div>
        </div>

        <Badge className={`${statusColors[status]} border`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </Badge>
      </div>
    </Card>
  );
}
