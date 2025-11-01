import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Calendar } from "lucide-react";

interface PatientRecordProps {
  title: string;
  date: string;
  doctor: string;
  category: string;
  notes?: string;
}

const categoryColors: Record<string, string> = {
  "Consultation": "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
  "Lab Results": "bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20",
  "Prescription": "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20",
  "Imaging": "bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20"
};

export default function PatientRecord({ title, date, doctor, category, notes }: PatientRecordProps) {
  return (
    <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer hover-elevate" data-testid="patient-record">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
          <FileText className="w-5 h-5 text-primary" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-base">{title}</h3>
            <Badge className={`${categoryColors[category] || categoryColors.Consultation} border flex-shrink-0`}>
              {category}
            </Badge>
          </div>
          
          <div className="space-y-1 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{date}</span>
            </div>
            <p>Dr. {doctor}</p>
            {notes && <p className="text-xs mt-2">{notes}</p>}
          </div>
        </div>
      </div>
    </Card>
  );
}
