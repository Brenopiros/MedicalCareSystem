import Header from "@/components/layout/Header";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import DoctorSection from "@/components/landing/DoctorSection";
import PatientSection from "@/components/landing/PatientSection";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/layout/Footer";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Features />
        <DoctorSection />
        <PatientSection />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
