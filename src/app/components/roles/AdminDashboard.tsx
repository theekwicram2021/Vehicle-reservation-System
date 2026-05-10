import { FileCheck, Users, TrendingUp, Calendar, Clock, CheckCircle, XCircle, Car, User as UserIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { toast } from "sonner";

export function FacultyAdminDashboard() {
  const handleApprove = (requestId: string) => {
    toast.success(`Request ${requestId} approved successfully!`);
  };

  const handleReject = (requestId: string) => {
    toast.error(`Request ${requestId} rejected`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Faculty Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Manage faculty vehicle reservations and approvals</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="shadow-lg border-0 border-l-4 border-t-2 border-t-orange-500 border-l-amber-500 rounded-xl hover:shadow-2xl hover:scale-[1.03] hover:brightness-105 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Pending Approvals</p>
                <p className="text-3xl font-bold text-amber-600">12</p>
              </div>
              <div className="bg-amber-100 p-3 rounded-full">
                <Clock className="w-8 h-8 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0 border-l-4 border-t-2 border-t-orange-500 border-l-emerald-500 rounded-xl hover:shadow-2xl hover:scale-[1.03] hover:brightness-105 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Approved Today</p>
                <p className="text-3xl font-bold text-emerald-600">8</p>
              </div>
              <div className="bg-emerald-100 p-3 rounded-full">
                <CheckCircle className="w-8 h-8 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0 border-l-4 border-t-2 border-t-orange-500 border-l-red-500 rounded-xl hover:shadow-2xl hover:scale-[1.03] hover:brightness-105 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Rejected</p>
                <p className="text-3xl font-bold text-red-600">3</p>
              </div>
              <div className="bg-red-100 p-3 rounded-full">
                <XCircle className="w-8 h-8 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0 border-l-4 border-t-2 border-t-orange-500 border-l-orange-500 rounded-xl hover:shadow-2xl hover:scale-[1.03] hover:brightness-105 transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Students</p>
                <p className="text-3xl font-bold text-orange-600">156</p>
              </div>
              <div className="bg-orange-100 p-3 rounded-full">
                <Users className="w-8 h-8 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Approval Queue - Full Width Table */}
      <Card className="shadow-lg border-0 rounded-xl hover:shadow-xl transition-shadow duration-300">
        <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-t-2 border-t-orange-500 rounded-t-xl">
          <CardTitle className="flex items-center gap-2 text-orange-900">
            <FileCheck className="w-5 h-5" />
            Pending Approval Queue
          </CardTitle>
          <CardDescription>Review and approve student vehicle requests</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-amber-50/50 hover:bg-amber-50/50">
                  <TableHead className="font-bold">Request ID</TableHead>
                  <TableHead className="font-bold">Student Name</TableHead>
                  <TableHead className="font-bold">Department</TableHead>
                  <TableHead className="font-bold">Vehicle Type</TableHead>
                  <TableHead className="font-bold">Date</TableHead>
                  <TableHead className="font-bold">Status</TableHead>
                  <TableHead className="font-bold text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { id: "REQ-2026-011", name: "Theekshana ickramasinghe", dept: "Engineering", vehicle: "Van", date: "May 10, 2026" },
                  { id: "REQ-2026-012", name: "Ravindu prabashara", dept: "Sciences", vehicle: "Sedan", date: "May 11, 2026" },
                  { id: "REQ-2026-013", name: "Hansaka ", dept: "Arts", vehicle: "SUV", date: "May 12, 2026" },
                  { id: "REQ-2026-014", name: "Pathum", dept: "Business", vehicle: "Bus", date: "May 13, 2026" },
                ].map((request) => (
                  <TableRow key={request.id} className="hover:bg-orange-50 transition-all duration-200">
                    <TableCell className="font-medium text-orange-600">{request.id}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <UserIcon className="w-4 h-4 text-gray-500" />
                        {request.name}
                      </div>
                    </TableCell>
                    <TableCell>{request.dept}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Car className="w-4 h-4 text-gray-500" />
                        {request.vehicle}
                      </div>
                    </TableCell>
                    <TableCell>{request.date}</TableCell>
                    <TableCell>
                      <Badge className="bg-amber-100 text-amber-800 border-amber-300">Pending</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-center gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleApprove(request.id)}
                          className="bg-emerald-600 hover:bg-emerald-700 hover:scale-105 transition-all duration-200 text-white"
                        >
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleReject(request.id)}
                          className="hover:scale-105 transition-all duration-200"
                        >
                          Reject
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Analytics and Upcoming */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-lg border-0 rounded-xl hover:shadow-xl transition-shadow duration-300">
          <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-t-2 border-t-orange-500 rounded-t-xl">
            <CardTitle className="flex items-center gap-2 text-orange-900">
              <TrendingUp className="w-5 h-5" />
              Department Analytics
            </CardTitle>
            <CardDescription>Reservation statistics for this month</CardDescription>
          </CardHeader>
          <CardContent className="p-6 bg-amber-50/30">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white rounded-lg border-l-4 border-emerald-500 hover:shadow-md transition-shadow">
                <span className="text-sm font-medium text-gray-700">Total Requests</span>
                <span className="text-lg font-bold text-emerald-600">47</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-white rounded-lg border-l-4 border-amber-500 hover:shadow-md transition-shadow">
                <span className="text-sm font-medium text-gray-700">Approval Rate</span>
                <span className="text-lg font-bold text-amber-600">82%</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-white rounded-lg border-l-4 border-orange-500 hover:shadow-md transition-shadow">
                <span className="text-sm font-medium text-gray-700">Peak Day</span>
                <span className="text-lg font-bold text-orange-600">Friday</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-white rounded-lg border-l-4 border-blue-500 hover:shadow-md transition-shadow">
                <span className="text-sm font-medium text-gray-700">Active Vehicles</span>
                <span className="text-lg font-bold text-blue-600">18</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0 rounded-xl hover:shadow-xl transition-shadow duration-300">
          <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-t-2 border-t-orange-500 rounded-t-xl">
            <CardTitle className="flex items-center gap-2 text-orange-900">
              <Calendar className="w-5 h-5" />
              Upcoming Reservations
            </CardTitle>
            <CardDescription>Scheduled vehicle reservations for the next 7 days</CardDescription>
          </CardHeader>
          <CardContent className="p-6 bg-amber-50/30">
            <div className="space-y-3">
              {[
                { date: "May 7", count: 4, vehicle: "2 Vans, 2 Sedans" },
                { date: "May 8", count: 6, vehicle: "3 Vans, 2 Sedans, 1 Bus" },
                { date: "May 9", count: 3, vehicle: "2 SUVs, 1 Sedan" },
                { date: "May 10", count: 5, vehicle: "3 Vans, 1 Bus, 1 Sedan" },
              ].map((day, i) => (
                <div key={i} className="p-4 bg-white rounded-lg border-l-4 border-orange-500 hover:shadow-md hover:scale-[1.02] transition-all duration-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700">{day.date}, 2026</span>
                    <Badge className="bg-gradient-to-r from-amber-600 to-orange-600 text-white">{day.count}</Badge>
                  </div>
                  <p className="text-xs text-gray-600">{day.vehicle}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
