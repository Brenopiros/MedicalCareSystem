import { Button } from "@/components/ui/button";
import { Calendar, MessageSquare, FileText } from "lucide-react";
import heroImage from "@assets/generated_images/Modern_clinic_hero_image_d349a715.png";

export default function Hero() {
  const handleGetStarted = () => {
    console.log("Get Started clicked");
  };

  const handleLearnMore = () => {
    console.log("Learn More clicked");
  };

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-background to-blue-50 dark:to-blue-950/20">
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground">
              Your Health, <span className="text-primary">Our Priority</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Modern medical care platform connecting patients with trusted healthcare professionals. Schedule appointments, access records, and communicate seamlessly.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button 
              size="lg" 
              className="px-8 py-6 text-base font-semibold"
              onClick={handleGetStarted}
              data-testid="button-get-started"
            >
              Get Started
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="px-8 py-6 text-base font-semibold backdrop-blur-sm"
              onClick={handleLearnMore}
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Easy</p>
                <p className="font-semibold">Scheduling</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Real-time</p>
                <p className="font-semibold">Chat</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Digital</p>
                <p className="font-semibold">Records</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src={heroImage} 
              alt="Modern medical clinic" 
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
