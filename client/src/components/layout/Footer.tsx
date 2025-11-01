import { Activity } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <Activity className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">Clínica Cãopeão</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Modern healthcare platform for better patient outcomes.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">For Patients</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><button className="hover:text-foreground transition-colors hover-elevate px-2 py-1 rounded">Find a Doctor</button></li>
              <li><button className="hover:text-foreground transition-colors hover-elevate px-2 py-1 rounded">Book Appointment</button></li>
              <li><button className="hover:text-foreground transition-colors hover-elevate px-2 py-1 rounded">Health Records</button></li>
              <li><button className="hover:text-foreground transition-colors hover-elevate px-2 py-1 rounded">Prescriptions</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">For Doctors</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><button className="hover:text-foreground transition-colors hover-elevate px-2 py-1 rounded">Join Platform</button></li>
              <li><button className="hover:text-foreground transition-colors hover-elevate px-2 py-1 rounded">Features</button></li>
              <li><button className="hover:text-foreground transition-colors hover-elevate px-2 py-1 rounded">Pricing</button></li>
              <li><button className="hover:text-foreground transition-colors hover-elevate px-2 py-1 rounded">Resources</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><button className="hover:text-foreground transition-colors hover-elevate px-2 py-1 rounded">About Us</button></li>
              <li><button className="hover:text-foreground transition-colors hover-elevate px-2 py-1 rounded">Contact</button></li>
              <li><button className="hover:text-foreground transition-colors hover-elevate px-2 py-1 rounded">Privacy Policy</button></li>
              <li><button className="hover:text-foreground transition-colors hover-elevate px-2 py-1 rounded">Terms of Service</button></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Clínica Cãopeão. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
