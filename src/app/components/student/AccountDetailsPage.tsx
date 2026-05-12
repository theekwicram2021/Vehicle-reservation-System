import { User, Mail, Phone, Building2, Calendar, IdCard, BookOpen } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Separator } from "../ui/separator";

export function AccountDetailsPage() {
  const accountData = {
    name: "Theekshana Wickramasinghe",
    studentId: "STU-2022-222153",
    faculty: "Faculty of Applied Sciences",
    department: "Faculty of Applied Sciences",

    email: "theeks21@wyb.edu",
    phone: "+94 706663031",
    enrollmentDate: "September 1, 2024",
    year: "2nd Year",
    status: "Active"
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Account Details</h1>
        <p className="text-gray-600 mt-2">View your personal and academic information</p>
      </div>

      {/* Profile Card */}
      <Card className="shadow-lg border-0">
        <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <div className="flex items-center gap-6">
            <Avatar className="h-24 w-24 border-4 border-white shadow-lg">
              <AvatarFallback className="bg-blue-500 text-white text-2xl font-bold">
                {accountData.name.split(" ").map(n => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-3xl mb-2">{accountData.name}</CardTitle>
              <CardDescription className="text-blue-100 text-lg">
                {accountData.studentId}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Information Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Academic Information */}
        <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 border-b">
            <CardTitle className="flex items-center gap-2 text-blue-900">
              <BookOpen className="w-5 h-5" />
              Academic Information
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Building2 className="w-5 h-5 text-blue-600 mt-1" />
                <div className="flex-1">
                  <p className="text-sm text-gray-500">Faculty</p>
                  <p className="font-semibold text-gray-800">{accountData.faculty}</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-blue-600 mt-1" />
                <div className="flex-1">
                  <p className="text-sm text-gray-500">Department</p>
                  <p className="font-semibold text-gray-800">{accountData.department}</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-blue-600 mt-1" />
                <div className="flex-1">
                  <p className="text-sm text-gray-500">Year of Study</p>
                  <p className="font-semibold text-gray-800">{accountData.year}</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-start gap-3">
                <IdCard className="w-5 h-5 text-blue-600 mt-1" />
                <div className="flex-1">
                  <p className="text-sm text-gray-500">Enrollment Date</p>
                  <p className="font-semibold text-gray-800">{accountData.enrollmentDate}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300">
          <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 border-b">
            <CardTitle className="flex items-center gap-2 text-green-900">
              <User className="w-5 h-5" />
              Contact Information
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-green-600 mt-1" />
                <div className="flex-1">
                  <p className="text-sm text-gray-500">Email Address</p>
                  <p className="font-semibold text-gray-800 break-all">{accountData.email}</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-green-600 mt-1" />
                <div className="flex-1">
                  <p className="text-sm text-gray-500">Phone Number</p>
                  <p className="font-semibold text-gray-800">{accountData.phone}</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-start gap-3">
                <IdCard className="w-5 h-5 text-green-600 mt-1" />
                <div className="flex-1">
                  <p className="text-sm text-gray-500">Student ID</p>
                  <p className="font-semibold text-gray-800">{accountData.studentId}</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 flex items-center justify-center mt-1">
                  <div className={`w-3 h-3 rounded-full ${accountData.status === "Active" ? "bg-green-500" : "bg-red-500"}`} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-500">Account Status</p>
                  <p className="font-semibold text-green-600">{accountData.status}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Information */}
      <Card className="shadow-lg border-0">
        <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100 border-b">
          <CardTitle className="text-orange-900">Important Notes</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-orange-600 font-bold mt-1">•</span>
              <span>To update your contact information, please visit the Registrar's Office or use the Edit Profile page.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-600 font-bold mt-1">•</span>
              <span>Keep your student ID card with you at all times when using university vehicles.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-600 font-bold mt-1">•</span>
              <span>For account-related issues, contact the IT Help Desk at support@university.edu</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
