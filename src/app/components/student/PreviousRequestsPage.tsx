import { useState } from "react";
import { FileText, Search, Calendar, Car, MapPin, Filter, ChevronDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

interface Request {
  id: string;
  requestDate: string;
  vehicleType: string;
  reservationDate: string;
  destination: string;
  approvalStatus: "approved" | "pending" | "rejected";
  allocationStatus: "allocated" | "not-allocated" | "pending";
  purpose: string;
}

const mockRequests: Request[] = [
  {
    id: "REQ-2026-001",
    requestDate: "May 5, 2026",
    vehicleType: "SUV",
    reservationDate: "May 10, 2026",
    destination: "City Convention Center",
    approvalStatus: "approved",
    allocationStatus: "allocated",
    purpose: "Academic Conference"
  },
  {
    id: "REQ-2026-002",
    requestDate: "May 4, 2026",
    vehicleType: "Van",
    reservationDate: "May 12, 2026",
    destination: "Research Laboratory",
    approvalStatus: "pending",
    allocationStatus: "not-allocated",
    purpose: "Research Field Trip"
  },
  {
    id: "REQ-2026-003",
    requestDate: "May 3, 2026",
    vehicleType: "Sedan",
    reservationDate: "May 8, 2026",
    destination: "Downtown Library",
    approvalStatus: "rejected",
    allocationStatus: "not-allocated",
    purpose: "Document Collection"
  },
  {
    id: "REQ-2026-004",
    requestDate: "May 2, 2026",
    vehicleType: "Bus",
    reservationDate: "May 15, 2026",
    destination: "State University Campus",
    approvalStatus: "approved",
    allocationStatus: "allocated",
    purpose: "Inter-University Sports Event"
  },
  {
    id: "REQ-2026-005",
    requestDate: "May 1, 2026",
    vehicleType: "Sedan",
    reservationDate: "May 7, 2026",
    destination: "Medical Center",
    approvalStatus: "approved",
    allocationStatus: "pending",
    purpose: "Medical Emergency Drill"
  },
  {
    id: "REQ-2026-006",
    requestDate: "April 30, 2026",
    vehicleType: "Van",
    reservationDate: "May 5, 2026",
    destination: "Museum of Science",
    approvalStatus: "pending",
    allocationStatus: "not-allocated",
    purpose: "Educational Tour"
  },
];

export function PreviousRequestsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const filteredRequests = mockRequests.filter((req) => {
    const matchesSearch =
      req.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.vehicleType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.destination.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === "all" || req.approvalStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getApprovalStatusBadge = (status: Request["approvalStatus"]) => {
    switch (status) {
      case "approved":
        return (
          <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300 hover:bg-emerald-200">
            Approved
          </Badge>
        );
      case "pending":
        return (
          <Badge className="bg-amber-100 text-amber-800 border-amber-300 hover:bg-amber-200">
            Pending
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-red-100 text-red-800 border-red-300 hover:bg-red-200">
            Rejected
          </Badge>
        );
    }
  };

  const getAllocationStatusBadge = (status: Request["allocationStatus"]) => {
    switch (status) {
      case "allocated":
        return (
          <Badge className="bg-blue-100 text-blue-800 border-blue-300 hover:bg-blue-200">
            Allocated
          </Badge>
        );
      case "pending":
        return (
          <Badge className="bg-amber-100 text-amber-800 border-amber-300 hover:bg-amber-200">
            Pending
          </Badge>
        );
      case "not-allocated":
        return (
          <Badge className="bg-gray-100 text-gray-800 border-gray-300 hover:bg-gray-200">
            Not Allocated
          </Badge>
        );
    }
  };

  const statusCounts = {
    all: mockRequests.length,
    approved: mockRequests.filter(r => r.approvalStatus === "approved").length,
    pending: mockRequests.filter(r => r.approvalStatus === "pending").length,
    rejected: mockRequests.filter(r => r.approvalStatus === "rejected").length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Previous Requests</h1>
        <p className="text-gray-600 mt-2">View and track your vehicle reservation history</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 border-l-4 border-t-2 border-t-orange-500 border-l-orange-500 rounded-xl">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Requests</p>
                <p className="text-2xl font-bold text-gray-800">{statusCounts.all}</p>
              </div>
              <FileText className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 border-l-4 border-t-2 border-t-orange-500 border-l-emerald-500 rounded-xl">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Approved</p>
                <p className="text-2xl font-bold text-emerald-600">{statusCounts.approved}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                <span className="text-emerald-600 font-bold">✓</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 border-l-4 border-t-2 border-t-orange-500 border-l-amber-500 rounded-xl">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-amber-600">{statusCounts.pending}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                <span className="text-amber-600 font-bold">⏱</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 border-l-4 border-t-2 border-t-orange-500 border-l-red-500 rounded-xl">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Rejected</p>
                <p className="text-2xl font-bold text-red-600">{statusCounts.rejected}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                <span className="text-red-600 font-bold">✕</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="shadow-lg border-0 rounded-xl hover:shadow-xl transition-shadow duration-300">
        <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-t-2 border-t-orange-500 rounded-t-xl">
          <CardTitle className="flex items-center gap-2 text-orange-900">
            <Filter className="w-5 h-5" />
            Filter Requests
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 bg-amber-50/30">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by request ID, vehicle type, or destination..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 hover:border-orange-400 focus:ring-orange-500 transition-all duration-200"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48 hover:border-orange-400 focus:ring-orange-500 transition-all duration-200">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Requests Table */}
      <Card className="shadow-lg border-0 rounded-xl hover:shadow-xl transition-shadow duration-300">
        <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-t-2 border-t-orange-500 rounded-t-xl">
          <CardTitle className="flex items-center gap-2 text-orange-900">
            <FileText className="w-5 h-5" />
            Request History
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-amber-50/50 hover:bg-amber-50/50">
                  <TableHead className="font-bold">Request ID</TableHead>
                  <TableHead className="font-bold">Request Date</TableHead>
                  <TableHead className="font-bold">Vehicle Type</TableHead>
                  <TableHead className="font-bold">Reservation Date</TableHead>
                  <TableHead className="font-bold">Destination</TableHead>
                  <TableHead className="font-bold">Approval Status</TableHead>
                  <TableHead className="font-bold">Allocation Status</TableHead>
                  <TableHead className="font-bold text-center">Details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRequests.map((request) => (
                  <>
                    <TableRow
                      key={request.id}
                      className="hover:bg-orange-50 transition-all duration-200 cursor-pointer hover:scale-[1.005]"
                      onClick={() => setExpandedRow(expandedRow === request.id ? null : request.id)}
                    >
                      <TableCell className="font-medium text-orange-600">{request.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          {request.requestDate}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Car className="w-4 h-4 text-gray-500" />
                          {request.vehicleType}
                        </div>
                      </TableCell>
                      <TableCell>{request.reservationDate}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-500" />
                          {request.destination}
                        </div>
                      </TableCell>
                      <TableCell>{getApprovalStatusBadge(request.approvalStatus)}</TableCell>
                      <TableCell>{getAllocationStatusBadge(request.allocationStatus)}</TableCell>
                      <TableCell className="text-center">
                        <button className="hover:bg-orange-100 p-2 rounded transition-colors">
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              expandedRow === request.id ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </TableCell>
                    </TableRow>
                    {expandedRow === request.id && (
                      <TableRow className="bg-orange-50">
                        <TableCell colSpan={8} className="p-4">
                          <div className="bg-white rounded-lg p-4 shadow-inner border-l-4 border-orange-500">
                            <h4 className="font-semibold text-gray-800 mb-2">Purpose:</h4>
                            <p className="text-gray-700">{request.purpose}</p>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
