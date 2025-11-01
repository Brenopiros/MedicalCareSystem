import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import patientsImage from "@assets/generated_images/Diverse_patients_feature_eca45e7d.png";

const benefits = [
  "Book appointments 24/7 online",
  "Video consultations available",
  "Get prescription refills instantly",
  "Track your health history",
  "Receive appointment reminders"
];

export default function PatientSection() {
  const handleSignUp = () => {
    console.log("Sign Up as Patient clicked");
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-foreground">
              For Patients
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Take control of your health journey with convenient access to quality healthcare. Everything you need, right at your fingertips.
            </p>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-foreground">{benefit}</p>
                </div>
              ))}
            </div>

            <Button 
              size="lg" 
              className="mt-4"
              onClick={handleSignUp}
              data-testid="button-signup-patient"
            >
              Sign Up Today
            </Button>
          </div>

          <div>
            <img 
              src={patientsImage} 
              alt="Happy patients in clinic" 
              className="w-full h-auto rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
