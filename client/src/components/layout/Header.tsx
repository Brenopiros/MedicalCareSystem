import { Button } from "@/components/ui/button";
import { Activity } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [activeLink, setActiveLink] = useState("home");

  const handleLogin = () => {
    console.log("Login clicked");
  };

  const handleSignUp = () => {
    console.log("Sign Up clicked");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <Activity className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold">Clínica Cãopeão</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => setActiveLink("home")}
            className={`text-sm font-medium transition-colors hover-elevate px-3 py-2 rounded-md ${
              activeLink === "home" ? "text-primary" : "text-muted-foreground"
            }`}
            data-testid="nav-home"
          >
            Home
          </button>
          <button
            onClick={() => setActiveLink("features")}
            className={`text-sm font-medium transition-colors hover-elevate px-3 py-2 rounded-md ${
              activeLink === "features" ? "text-primary" : "text-muted-foreground"
            }`}
            data-testid="nav-features"
          >
            Features
          </button>
          <button
            onClick={() => setActiveLink("doctors")}
            className={`text-sm font-medium transition-colors hover-elevate px-3 py-2 rounded-md ${
              activeLink === "doctors" ? "text-primary" : "text-muted-foreground"
            }`}
            data-testid="nav-doctors"
          >
            For Doctors
          </button>
          <button
            onClick={() => setActiveLink("patients")}
            className={`text-sm font-medium transition-colors hover-elevate px-3 py-2 rounded-md ${
              activeLink === "patients" ? "text-primary" : "text-muted-foreground"
            }`}
            data-testid="nav-patients"
          >
            For Patients
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            onClick={handleLogin}
            data-testid="button-login"
          >
            Login
          </Button>
          <Button 
            onClick={handleSignUp}
            data-testid="button-signup"
          >
            Sign Up
          </Button>
        </div>
      </div>
    </header>
  );
}
