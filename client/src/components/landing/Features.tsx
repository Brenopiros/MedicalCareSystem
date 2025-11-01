import { Calendar, MessageSquare, FileText, Users, BarChart3, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description: "Book appointments with ease. View available slots and get instant confirmations."
  },
  {
    icon: MessageSquare,
    title: "Secure Messaging",
    description: "Communicate directly with your doctor through our HIPAA-compliant chat system."
  },
  {
    icon: FileText,
    title: "Digital Records",
    description: "Access your complete medical history, prescriptions, and test results anytime."
  },
  {
    icon: Users,
    title: "Family Management",
    description: "Manage healthcare for your entire family from a single account."
  },
  {
    icon: BarChart3,
    title: "Health Analytics",
    description: "Track your health trends and receive personalized insights from your data."
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "Your medical data is encrypted and protected with industry-leading security."
  }
];

export default function Features() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold text-foreground">
            Everything You Need for Better Healthcare
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our platform brings together patients, doctors, and administrators in one seamless experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="p-8 hover:shadow-lg transition-shadow"
              data-testid={`feature-card-${index}`}
            >
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
