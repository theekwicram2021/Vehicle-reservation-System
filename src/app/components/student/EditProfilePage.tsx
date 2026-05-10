import { useState } from "react";
import { User, Mail, Phone, Save, X } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "../ui/avatar";

export function EditProfilePage() {
  const [formData, setFormData] = useState({
    name: "Theekshana Wickramasinghe",
    email: "theekshana@wyb.edu",
    phone: "+ 94 703629078",
    alternateEmail: "",
    emergencyContact: "+94 703629078",
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    toast.success("Profile updated successfully!");
    setIsEditing(false);
  };

  const handleCancel = () => {
    // Reset to original values
    setFormData({
      name: "Theekshana ickramasinghe",
      email: "theekshana@wyb.edu",
      phone: "+94 703628078",
      alternateEmail: "",
      emergencyContact: "+94 703628078",
    });
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Edit Profile</h1>
        <p className="text-gray-600 mt-2">Update your personal information and contact details</p>
      </div>

      {/* Profile Header */}
      <Card className="shadow-lg border-0">
        <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Avatar className="h-20 w-20 border-4 border-white shadow-lg">
                <AvatarFallback className="bg-blue-500 text-white text-xl font-bold">
                  {formData.name.split(" ").map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-2xl">{formData.name}</CardTitle>
                <CardDescription className="text-blue-100">Student Profile</CardDescription>
              </div>
            </div>
            {!isEditing && (
              <Button
                onClick={() => setIsEditing(true)}
                variant="secondary"
                className="bg-white text-blue-600 hover:bg-blue-50 hover:scale-105 transition-all duration-200"
              >
                <User className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            )}
          </div>
        </CardHeader>
      </Card>

      {/* Edit Form */}
      <Card className="shadow-lg border-0">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 border-b">
          <CardTitle className="flex items-center gap-2 text-blue-900">
            <User className="w-5 h-5" />
            Personal Information
          </CardTitle>
          <CardDescription>
            {isEditing ? "Make changes to your profile information" : "View your profile information"}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {/* Full Name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-gray-700 font-semibold flex items-center gap-2">
              <User className="w-4 h-4" />
              Full Name
            </Label>
            <Input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              disabled={!isEditing}
              className={isEditing ? "border-blue-300" : "bg-gray-50"}
            />
            <p className="text-xs text-gray-500">Your official name as registered with the university</p>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-700 font-semibold flex items-center gap-2">
              <Mail className="w-4 h-4" />
              University Email
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              disabled
              className="bg-gray-50"
            />
            <p className="text-xs text-gray-500">University email cannot be changed. Contact IT for assistance.</p>
          </div>

          {/* Alternate Email */}
          <div className="space-y-2">
            <Label htmlFor="alternateEmail" className="text-gray-700 font-semibold flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Alternate Email (Optional)
            </Label>
            <Input
              id="alternateEmail"
              type="email"
              placeholder="your.email@example.com"
              value={formData.alternateEmail}
              onChange={(e) => setFormData({ ...formData, alternateEmail: e.target.value })}
              disabled={!isEditing}
              className={isEditing ? "border-blue-300" : "bg-gray-50"}
            />
            <p className="text-xs text-gray-500">A secondary email for notifications</p>
          </div>

          {/* Phone Number */}
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-gray-700 font-semibold flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Phone Number
            </Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              disabled={!isEditing}
              className={isEditing ? "border-blue-300" : "bg-gray-50"}
            />
            <p className="text-xs text-gray-500">Your primary contact number</p>
          </div>

          {/* Emergency Contact */}
          <div className="space-y-2">
            <Label htmlFor="emergencyContact" className="text-gray-700 font-semibold flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Emergency Contact Number
            </Label>
            <Input
              id="emergencyContact"
              type="tel"
              value={formData.emergencyContact}
              onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
              disabled={!isEditing}
              className={isEditing ? "border-blue-300" : "bg-gray-50"}
            />
            <p className="text-xs text-gray-500">Contact person in case of emergency</p>
          </div>

          {/* Action Buttons */}
          {isEditing && (
            <div className="flex gap-4 pt-4">
              <Button
                onClick={handleSave}
                className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-102 transition-all duration-200"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
              <Button
                onClick={handleCancel}
                variant="outline"
                className="flex-1 border-2 border-gray-300 hover:bg-gray-100 hover:scale-102 transition-all duration-200"
              >
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Information Notice */}
      <Card className="shadow-lg border-0 border-l-4 border-l-blue-500">
        <CardContent className="p-4">
          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-blue-600 text-sm font-bold">ℹ</span>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-1">Privacy Notice</h4>
              <p className="text-sm text-gray-600">
                Your information is kept secure and is only used for university administrative purposes and vehicle reservation management.
                For any changes to academic information, please contact the Registrar's Office.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
