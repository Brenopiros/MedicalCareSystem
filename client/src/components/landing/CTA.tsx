import { Button } from "@/components/ui/button";

export default function CTA() {
  const handleGetStarted = () => {
    console.log("CTA Get Started clicked");
  };

  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="max-w-3xl mx-auto px-6 text-center space-y-8">
        <h2 className="text-4xl md:text-5xl font-bold">
          Ready to Transform Your Healthcare Experience?
        </h2>
        <p className="text-xl opacity-90">
          Join thousands of patients and doctors already using our platform for better healthcare outcomes.
        </p>
        <Button 
          size="lg" 
          variant="secondary"
          className="px-8 py-6 text-base font-semibold"
          onClick={handleGetStarted}
          data-testid="button-cta-started"
        >
          Get Started Now
        </Button>
      </div>
    </section>
  );
}
