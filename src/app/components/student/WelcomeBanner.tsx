import { Car, Calendar, MessageSquare } from "lucide-react";
import { Card, CardContent } from "../ui/card";

export function WelcomeBanner() {
  return (
    <Card className="shadow-lg border-0 mb-6 overflow-hidden rounded-xl hover:shadow-2xl transition-shadow duration-300">
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-orange-700 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">Welcome to Vehicle Reservation System</h2>
              <p className="text-amber-100 mb-4">
                Quick and easy vehicle reservation for university students
              </p>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <div className="bg-orange-500 bg-opacity-50 p-2 rounded-lg">
                    <Car className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-amber-200">Available</p>
                    <p className="font-bold">12 Vehicles</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-orange-500 bg-opacity-50 p-2 rounded-lg">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-amber-200">Your Bookings</p>
                    <p className="font-bold">3 Active</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-orange-500 bg-opacity-50 p-2 rounded-lg">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-amber-200">Messages</p>
                    <p className="font-bold">2 Unread</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white bg-opacity-10 p-6 rounded-full hover:bg-opacity-20 transition-all duration-300 hover:scale-105">
                <Car className="w-20 h-20" />
              </div>
            </div>
          </div>
        </CardContent>
      </div>
    </Card>
  );
}
