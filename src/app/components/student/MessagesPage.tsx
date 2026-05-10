import { useState } from "react";
import { Mail, Search, ChevronRight, Clock, User } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";

interface Message {
  id: string;
  sender: string;
  subject: string;
  preview: string;
  content: string;
  date: string;
  time: string;
  read: boolean;
  type: "approval" | "rejection" | "info";
}

const mockMessages: Message[] = [
  {
    id: "1",
    sender: "Faculty Admin",
    subject: "Vehicle Reservation Approved",
    preview: "Your vehicle reservation request for May 10, 2026 has been approved...",
    content: "Dear Student,\n\nYour vehicle reservation request for May 10, 2026 has been approved. The SUV will be ready for pickup at 9:00 AM from the main parking lot.\n\nPlease bring your student ID and signed authorization form.\n\nBest regards,\nFaculty Admin",
    date: "May 5, 2026",
    time: "10:30 AM",
    read: false,
    type: "approval"
  },
  {
    id: "2",
    sender: "University Deputy",
    subject: "Reservation Request - More Information Needed",
    preview: "We need additional details about your reservation request...",
    content: "Dear Student,\n\nWe need more information regarding your vehicle reservation request submitted on May 3, 2026.\n\nPlease provide:\n1. Detailed itinerary\n2. Supervisor approval letter\n3. Expected return time\n\nReply to this message with the required documents.\n\nThank you,\nUniversity Deputy Registrar",
    date: "May 4, 2026",
    time: "2:15 PM",
    read: false,
    type: "info"
  },
  {
    id: "3",
    sender: "Dean's Office",
    subject: "Reservation Request Declined",
    preview: "Unfortunately, your request for May 8 cannot be accommodated...",
    content: "Dear Student,\n\nWe regret to inform you that your vehicle reservation request for May 8, 2026 cannot be accommodated due to prior bookings and unavailability of vehicles.\n\nWe recommend submitting your request at least 2 weeks in advance to ensure availability.\n\nYou may resubmit for alternative dates.\n\nSincerely,\nDean's Office",
    date: "May 3, 2026",
    time: "11:00 AM",
    read: true,
    type: "rejection"
  },
  {
    id: "4",
    sender: "System Notification",
    subject: "Reminder: Pick up vehicle tomorrow",
    preview: "This is a reminder that your reserved vehicle is ready for pickup...",
    content: "Dear Student,\n\nThis is a friendly reminder that your reserved vehicle (Sedan - License Plate: ABC-123) is ready for pickup tomorrow, May 7, 2026 at 8:00 AM.\n\nPickup Location: Main Campus Parking Lot B\nReturn By: May 7, 2026 at 6:00 PM\n\nPlease arrive on time with all required documents.\n\nThank you!",
    date: "May 6, 2026",
    time: "3:45 PM",
    read: true,
    type: "info"
  },
];

export function MessagesPage() {
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(mockMessages[0]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMessages = mockMessages.filter(
    (msg) =>
      msg.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.sender.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getTypeBadgeColor = (type: Message["type"]) => {
    switch (type) {
      case "approval":
        return "bg-emerald-100 text-emerald-800 border-emerald-300";
      case "rejection":
        return "bg-red-100 text-red-800 border-red-300";
      case "info":
        return "bg-amber-100 text-amber-800 border-amber-300";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Messages</h1>
        <p className="text-gray-600 mt-2">View and manage your notifications</p>
      </div>

      <Card className="shadow-lg border-0 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 h-[calc(100vh-240px)]">
          {/* Message List */}
          <div className="border-r bg-gray-50">
            {/* Search */}
            <div className="p-4 bg-white border-b">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search messages..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="h-[calc(100%-73px)]">
              <div className="divide-y">
                {filteredMessages.map((message) => (
                  <button
                    key={message.id}
                    onClick={() => setSelectedMessage(message)}
                    className={`w-full p-4 text-left hover:bg-orange-50 transition-all duration-300 hover:scale-[1.01] ${
                      selectedMessage?.id === message.id ? "bg-orange-100 border-l-4 border-orange-600" : ""
                    } ${!message.read ? "bg-amber-50" : ""}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Mail className={`w-4 h-4 ${!message.read ? "text-orange-600" : "text-gray-400"}`} />
                        <span className={`font-semibold text-sm ${!message.read ? "text-gray-900" : "text-gray-600"}`}>
                          {message.sender}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                    <h3 className={`text-sm mb-1 ${!message.read ? "font-bold text-gray-900" : "text-gray-700"}`}>
                      {message.subject}
                    </h3>
                    <p className="text-xs text-gray-500 line-clamp-2">{message.preview}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Clock className="w-3 h-3 text-gray-400" />
                      <span className="text-xs text-gray-500">{message.time}</span>
                    </div>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Message Content */}
          <div className="col-span-2 bg-white">
            {selectedMessage ? (
              <div className="h-full flex flex-col">
                {/* Message Header */}
                <div className="p-6 border-b bg-gradient-to-r from-amber-50 to-orange-50 border-t-2 border-t-orange-500">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h2 className="text-xl font-bold text-gray-900 mb-2">{selectedMessage.subject}</h2>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          <span>From: {selectedMessage.sender}</span>
                        </div>
                        <Separator orientation="vertical" className="h-4" />
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>{selectedMessage.date} at {selectedMessage.time}</span>
                        </div>
                      </div>
                    </div>
                    <Badge className={getTypeBadgeColor(selectedMessage.type)}>
                      {selectedMessage.type.charAt(0).toUpperCase() + selectedMessage.type.slice(1)}
                    </Badge>
                  </div>
                </div>

                {/* Message Body */}
                <ScrollArea className="flex-1 p-6">
                  <div className="prose max-w-none">
                    <p className="whitespace-pre-wrap text-gray-700 leading-relaxed">{selectedMessage.content}</p>
                  </div>
                </ScrollArea>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <Mail className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">Select a message to view</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
