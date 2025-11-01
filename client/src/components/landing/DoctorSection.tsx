import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import doctorTechImage from "@assets/generated_images/Doctor_with_technology_73e3b4ae.png";

const benefits = [
  "Manage your schedule efficiently",
  "Access patient records securely",
  "Real-time chat with patients",
  "Digital prescriptions and notes",
  "Analytics and insights dashboard"
];

export default function DoctorSection() {
  const handleJoinAsDoctor = () => {
    console.log("Join as Doctor clicked");
  };

  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <img 
              src={doctorTechImage} 
              alt="Doctor using digital technology" 
              className="w-full h-auto rounded-2xl shadow-lg"
            />
          </div>

          <div className="space-y-6 order-1 md:order-2">
            <h2 className="text-4xl font-bold text-card-foreground">
              For Healthcare Professionals
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Streamline your practice with powerful tools designed for modern healthcare providers. Focus on what matters most - your patients.
            </p>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-card-foreground">{benefit}</p>
                </div>
              ))}
            </div>

            <Button 
              size="lg" 
              className="mt-4"
              onClick={handleJoinAsDoctor}
              data-testid="button-join-doctor"
            >
              Join as a Doctor
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
