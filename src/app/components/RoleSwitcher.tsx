import { Users } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import type { UserRole } from "../App";

interface RoleSwitcherProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export function RoleSwitcher({ currentRole, onRoleChange }: RoleSwitcherProps) {
  const roles = [
    { value: "student", label: "User", description: "User dashboard with reservation forms" },
    { value: "university-deputy", label: "University Deputy Registrar", description: "University-wide oversight" },
    { value: "faculty-deputy", label: "Genaral Deputy Registar", description: "Faculty-level operations" },
    { value: "dean", label: "Dean of Faculty", description: "Executive overview and analytics" },
    { value: "senior-officer", label: "Senior Officer", description: "Request monitoring and complaint handling" },
  ] as const;

  return (
    <Card className="shadow-lg border-0 border-l-4 border-l-blue-600">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 border-b">
        <CardTitle className="flex items-center gap-2 text-blue-900">
          <Users className="w-5 h-5" />
          Switch User Role
        </CardTitle>
        <CardDescription>
          Demo: Switch between different user roles to see their dashboards
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <Select value={currentRole} onValueChange={(value) => onRoleChange(value as UserRole)}>
          <SelectTrigger className="w-full h-12">
            <SelectValue placeholder="Select a role" />
          </SelectTrigger>
          <SelectContent>
            {roles.map((role) => (
              <SelectItem key={role.value} value={role.value} className="cursor-pointer">
                <div className="flex flex-col gap-1 py-1">
                  <span className="font-semibold">{role.label}</span>
                  <span className="text-xs text-gray-500">{role.description}</span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </CardContent>
    </Card>
  );
}
