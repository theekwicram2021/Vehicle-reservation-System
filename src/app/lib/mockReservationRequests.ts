export type ApprovalStatus = "approved" | "pending" | "rejected";
export type AllocationStatus = "allocated" | "not-allocated" | "pending";

export type ReservationRequest = {
  id: string;
  requestDate: string;
  vehicleType: string;
  reservationDate: string;
  destination: string;
  approvalStatus: ApprovalStatus;
  allocationStatus: AllocationStatus;
  purpose: string;
};

export const mockReservationRequests: ReservationRequest[] = [
  {
    id: "REQ-2026-001",
    requestDate: "May 5, 2026",
    vehicleType: "SUV",
    reservationDate: "May 10, 2026",
    destination: "City Convention Center",
    approvalStatus: "approved",
    allocationStatus: "allocated",
    purpose: "Academic Conference",
  },
  {
    id: "REQ-2026-002",
    requestDate: "May 4, 2026",
    vehicleType: "Van",
    reservationDate: "May 12, 2026",
    destination: "Research Laboratory",
    approvalStatus: "pending",
    allocationStatus: "pending",
    purpose: "Research Field Trip",
  },
  {
    id: "REQ-2026-003",
    requestDate: "May 3, 2026",
    vehicleType: "Sedan",
    reservationDate: "May 8, 2026",
    destination: "Downtown Library",
    approvalStatus: "rejected",
    allocationStatus: "not-allocated",
    purpose: "Document Collection",
  },
  {
    id: "REQ-2026-004",
    requestDate: "May 2, 2026",
    vehicleType: "Bus",
    reservationDate: "May 15, 2026",
    destination: "State University Campus",
    approvalStatus: "approved",
    allocationStatus: "allocated",
    purpose: "Inter-University Sports Event",
  },
  {
    id: "REQ-2026-005",
    requestDate: "May 1, 2026",
    vehicleType: "Sedan",
    reservationDate: "May 7, 2026",
    destination: "Medical Center",
    approvalStatus: "approved",
    allocationStatus: "pending",
    purpose: "Medical Emergency Drill",
  },
  {
    id: "REQ-2026-006",
    requestDate: "April 30, 2026",
    vehicleType: "Van",
    reservationDate: "May 5, 2026",
    destination: "Museum of Science",
    approvalStatus: "pending",
    allocationStatus: "not-allocated",
    purpose: "Educational Tour",
  },
];

