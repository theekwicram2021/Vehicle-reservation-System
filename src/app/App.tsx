import { useState } from "react";
import { UniversityDashboard } from "./components/UniversityDashboard";
import { RoleSwitcher } from "./components/RoleSwitcher";
import { Toaster } from "./components/ui/sonner";

export type UserRole = "student" | "faculty-admin" | "university-deputy" | "faculty-deputy" | "dean" | "senior-officer";

export default function App() {
  const [currentRole, setCurrentRole] = useState<UserRole>("student");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Role Switcher - Demo Only */}
      <div className="fixed bottom-6 right-6 z-50 w-96">
        <RoleSwitcher currentRole={currentRole} onRoleChange={setCurrentRole} />
      </div>
      
      <UniversityDashboard role={currentRole} />
      <Toaster />
    </div>
  );
}