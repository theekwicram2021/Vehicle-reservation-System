import { useRef, useState } from "react";
import { Car, Download, RotateCcw, Send } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Separator } from "../ui/separator";
import { toast } from "sonner";

export function VehicleReservationForm() {
  const [formData, setFormData] = useState({
    // Section 1: Applicant Information
    applicantName: "",
    faculty: "",
    designation: "",
    purposeOfTravel: "",
    contactNumber: "",
    email: "",
    attachmentFileName: "",

    // Section 2: Journey Details
    dateOfJourney: "",
    timeOfDeparture: "",
    expectedReturnTime: "",
    pickupLocation: "",
    destination: "",
    routeDetails: "",
    numberOfPassengers: "",
    specialRequirements: "",

    // Section 3: Vehicle Requirement
    vehicleType: "",
    driverRequired: "yes",
    fuelRequirement: "",
    estimatedDistance: "",
    additionalInstructions: "",
  });





  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleChooseFile = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setFormData((prev) => ({ ...prev, attachmentFileName: "" }));
      return;
    }

    const allowedTypes = ["application/pdf", "image/png", "image/jpeg"];
    const maxBytes = 2 * 1024 * 1024; // 2MB

    if (!allowedTypes.includes(file.type)) {
      toast.error("Please upload a PDF or PNG/JPG file");
      e.target.value = "";
      setFormData((prev) => ({ ...prev, attachmentFileName: "" }));
      return;
    }

    if (file.size > maxBytes) {
      toast.error("File size must be under 2MB");
      e.target.value = "";
      setFormData((prev) => ({ ...prev, attachmentFileName: "" }));
      return;
    }

    setFormData((prev) => ({ ...prev, attachmentFileName: file.name }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.attachmentFileName) {
      toast.error("Please attach the application (PDF/PNG/JPG) under 2MB");
      return;
    }

    const requiredFields = [
      formData.applicantName,
      formData.faculty,
      formData.designation,
      formData.purposeOfTravel,
      formData.contactNumber,
      formData.email,
      formData.dateOfJourney,
      formData.timeOfDeparture,
      formData.expectedReturnTime,
      formData.pickupLocation,
      formData.destination,
      formData.numberOfPassengers,
      formData.vehicleType,
    ];

    if (requiredFields.some(field => !field)) {
      toast.error("Please fill in all required fields");
      return;
    }

    toast.success("Vehicle reservation form submitted successfully!");

    // Reset form
    handleReset();
  };

  const handleReset = () => {
    setFormData({
      applicantName: "",
      faculty: "",
      designation: "",
      purposeOfTravel: "",
      contactNumber: "",
      email: "",
      attachmentFileName: "",
      dateOfJourney: "",

      timeOfDeparture: "",
      expectedReturnTime: "",
      pickupLocation: "",
      destination: "",
      routeDetails: "",
      numberOfPassengers: "",
      specialRequirements: "",
      vehicleType: "",
      driverRequired: "yes",
      fuelRequirement: "",
      estimatedDistance: "",
      additionalInstructions: "",
    });
  };

  const handleDownloadPDF = () => {
    toast.info("PDF download feature will be available soon");
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">University Vehicle Reservation Form</h1>
          <p className="text-sm text-gray-600 mt-1">Please complete all sections accurately</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleDownloadPDF}
          className="flex items-center gap-2 border-orange-300 text-orange-700 hover:bg-orange-50"
        >
          <Download className="w-4 h-4" />
          Download PDF
        </Button>
      </div>

      {/* Main Form Card */}
      <Card className="border border-gray-300 shadow-sm bg-white">
        <CardContent className="p-0">
          <form onSubmit={handleSubmit}>
            {/* Form Header */}
            <div className="border-b-2 border-gray-300 p-6 bg-gray-50">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-orange-100 p-2 rounded">
                    <Car className="w-6 h-6 text-orange-700" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">UNIVERSITY VEHICLE RESERVATION FORM</h2>
                    <p className="text-xs text-gray-600 mt-0.5">Official Use Only - All Fields Mandatory Unless Stated</p>
                  </div>
                </div>
                <div className="border-2 border-gray-400 p-3 bg-white min-w-[180px]">
                  <p className="text-xs font-bold text-gray-700 text-center mb-2">OFFICE USE ONLY</p>
                  <div className="space-y-1 text-xs text-gray-600">
                    <div className="flex justify-between border-b border-gray-300 pb-1">
                      <span>Form No:</span>
                      <span className="font-mono">________</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-300 pb-1">
                      <span>Received:</span>
                      <span className="font-mono">________</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Status:</span>
                      <span className="font-mono">________</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 1: Applicant Information */}
            <div className="p-6 border-b border-gray-300">
              <div className="bg-gray-100 border-l-4 border-orange-500 px-4 py-2 mb-4">
                <h3 className="text-sm font-bold text-gray-800 uppercase">Section 1 – Applicant Information</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="applicantName" className="text-xs font-semibold text-gray-700 uppercase">
                    1. Applicant Name <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="applicantName"
                    value={formData.applicantName}
                    onChange={(e) => setFormData({ ...formData, applicantName: e.target.value })}
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    placeholder="Full name as per university records"
                  />
                </div>

                <div className="space-y-1.5 md:col-span-2">
                  <Label htmlFor="attachment" className="text-xs font-semibold text-gray-700 uppercase">
                    Attach Application Form (PDF/JPG/PNG) <span className="text-red-600">*</span>
                  </Label>

                  <input
                    id="attachment"
                    ref={fileInputRef}
                    type="file"
                    accept="application/pdf,image/png,image/jpeg"
                    className="hidden"
                    onChange={handleFileChange}
                  />

                  <div className="flex flex-col sm:flex-row gap-3 items-start">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleChooseFile}
                      className="border-orange-300 text-orange-700 hover:bg-orange-50"
                    >
                      Choose
                    </Button>

                    <div className="flex-1 text-xs text-gray-600">
                      <p className="font-medium text-gray-700">Selected file:</p>
                      <p className="truncate">{formData.attachmentFileName || "No file chosen"}</p>
                      <p className="mt-1">Accepted: PDF, PNG, JPG • Max: 2MB</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="faculty" className="text-xs font-semibold text-gray-700 uppercase">
                    2. Faculty / Department <span className="text-red-600">*</span>
                  </Label>

                  <Input
                    id="faculty"
                    value={formData.faculty}
                    onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    placeholder="e.g., Faculty of Engineering"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="designation" className="text-xs font-semibold text-gray-700 uppercase">
                    3. Designation / Position <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="designation"
                    value={formData.designation}
                    onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    placeholder="e.g., Senior Lecturer, Student"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contactNumber" className="text-xs font-semibold text-gray-700 uppercase">
                    5. Contact Number <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="contactNumber"
                    type="tel"
                    value={formData.contactNumber}
                    onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    placeholder="+94 XX XXX XXXX"
                  />
                </div>

                <div className="space-y-1.5 md:col-span-2">
                  <Label htmlFor="email" className="text-xs font-semibold text-gray-700 uppercase">
                    6. Email Address <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    placeholder="your.email@university.lk"
                  />
                </div>

                <div className="space-y-1.5 md:col-span-2">
                  <Label htmlFor="purposeOfTravel" className="text-xs font-semibold text-gray-700 uppercase">
                    4. Purpose of Travel <span className="text-red-600">*</span>
                  </Label>
                  <Textarea
                    id="purposeOfTravel"
                    value={formData.purposeOfTravel}
                    onChange={(e) => setFormData({ ...formData, purposeOfTravel: e.target.value })}
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500 min-h-20 resize-none"
                    placeholder="Provide detailed purpose of travel (official business, research, conference, etc.)"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Journey Details */}
            <div className="p-6 border-b border-gray-300">
              <div className="bg-gray-100 border-l-4 border-orange-500 px-4 py-2 mb-4">
                <h3 className="text-sm font-bold text-gray-800 uppercase">Section 2 – Journey Details</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="dateOfJourney" className="text-xs font-semibold text-gray-700 uppercase">
                    7. Date of Journey <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="dateOfJourney"
                    type="date"
                    value={formData.dateOfJourney}
                    onChange={(e) => setFormData({ ...formData, dateOfJourney: e.target.value })}
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="timeOfDeparture" className="text-xs font-semibold text-gray-700 uppercase">
                    8. Time of Departure <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="timeOfDeparture"
                    type="time"
                    value={formData.timeOfDeparture}
                    onChange={(e) => setFormData({ ...formData, timeOfDeparture: e.target.value })}
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="expectedReturnTime" className="text-xs font-semibold text-gray-700 uppercase">
                    9. Expected Return Time <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="expectedReturnTime"
                    type="time"
                    value={formData.expectedReturnTime}
                    onChange={(e) => setFormData({ ...formData, expectedReturnTime: e.target.value })}
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="pickupLocation" className="text-xs font-semibold text-gray-700 uppercase">
                    10. Pickup Location <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="pickupLocation"
                    value={formData.pickupLocation}
                    onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    placeholder="Main Gate, Faculty Entrance, etc."
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="destination" className="text-xs font-semibold text-gray-700 uppercase">
                    11. Destination <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="destination"
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    placeholder="Final destination address"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="numberOfPassengers" className="text-xs font-semibold text-gray-700 uppercase">
                    13. Number of Passengers <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="numberOfPassengers"
                    type="number"
                    min="1"
                    value={formData.numberOfPassengers}
                    onChange={(e) => setFormData({ ...formData, numberOfPassengers: e.target.value })}
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    placeholder="Total passengers"
                  />
                </div>

                <div className="space-y-1.5 md:col-span-3">
                  <Label htmlFor="routeDetails" className="text-xs font-semibold text-gray-700 uppercase">
                    12. Route / Travel Details
                  </Label>
                  <Textarea
                    id="routeDetails"
                    value={formData.routeDetails}
                    onChange={(e) => setFormData({ ...formData, routeDetails: e.target.value })}
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500 min-h-16 resize-none"
                    placeholder="Specify route, intermediate stops, or travel plan"
                  />
                </div>

                <div className="space-y-1.5 md:col-span-3">
                  <Label htmlFor="specialRequirements" className="text-xs font-semibold text-gray-700 uppercase">
                    14. Special Requirements
                  </Label>
                  <Textarea
                    id="specialRequirements"
                    value={formData.specialRequirements}
                    onChange={(e) => setFormData({ ...formData, specialRequirements: e.target.value })}
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500 min-h-16 resize-none"
                    placeholder="Air conditioning, accessibility needs, equipment transport, etc."
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Vehicle Requirement */}
            <div className="p-6 border-b border-gray-300">
              <div className="bg-gray-100 border-l-4 border-orange-500 px-4 py-2 mb-4">
                <h3 className="text-sm font-bold text-gray-800 uppercase">Section 3 – Vehicle Requirement</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="vehicleType" className="text-xs font-semibold text-gray-700 uppercase">
                    15. Type of Vehicle Required <span className="text-red-600">*</span>
                  </Label>
                  <Select value={formData.vehicleType} onValueChange={(value) => setFormData({ ...formData, vehicleType: value })}>
                    <SelectTrigger className="border-gray-300 focus:border-orange-500 focus:ring-orange-500">
                      <SelectValue placeholder="Select vehicle type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="car">Car</SelectItem>
                      <SelectItem value="van">Van</SelectItem>
                      <SelectItem value="bus">Bus</SelectItem>
                      <SelectItem value="mini-bus">Mini Bus</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold text-gray-700 uppercase">
                    16. Driver Required <span className="text-red-600">*</span>
                  </Label>
                  <RadioGroup
                    value={formData.driverRequired}
                    onValueChange={(value) => setFormData({ ...formData, driverRequired: value })}
                    className="flex gap-6 mt-2"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="yes" id="driver-yes" />
                      <Label htmlFor="driver-yes" className="text-sm cursor-pointer font-normal">Yes</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="no" id="driver-no" />
                      <Label htmlFor="driver-no" className="text-sm cursor-pointer font-normal">No</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="estimatedDistance" className="text-xs font-semibold text-gray-700 uppercase">
                    18. Estimated Distance (km)
                  </Label>
                  <Input
                    id="estimatedDistance"
                    type="number"
                    min="0"
                    value={formData.estimatedDistance}
                    onChange={(e) => setFormData({ ...formData, estimatedDistance: e.target.value })}
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    placeholder="Approximate distance"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="fuelRequirement" className="text-xs font-semibold text-gray-700 uppercase">
                    17. Fuel Requirement / Notes
                  </Label>
                  <Input
                    id="fuelRequirement"
                    value={formData.fuelRequirement}
                    onChange={(e) => setFormData({ ...formData, fuelRequirement: e.target.value })}
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                    placeholder="University fuel, self-funded, etc."
                  />
                </div>

                <div className="space-y-1.5 md:col-span-2">
                  <Label htmlFor="additionalInstructions" className="text-xs font-semibold text-gray-700 uppercase">
                    19. Additional Instructions
                  </Label>
                  <Textarea
                    id="additionalInstructions"
                    value={formData.additionalInstructions}
                    onChange={(e) => setFormData({ ...formData, additionalInstructions: e.target.value })}
                    className="border-gray-300 focus:border-orange-500 focus:ring-orange-500 min-h-16 resize-none"
                    placeholder="Any other specific requirements or instructions"
                  />
                </div>
              </div>
            </div>



            {/* Action Buttons */}
            <div className="p-6 bg-white border-t-2 border-gray-300">
              <div className="flex flex-col sm:flex-row gap-3 justify-end">

                <Button
                  type="button"
                  variant="outline"
                  onClick={handleReset}
                  className="border-gray-400 text-gray-700 hover:bg-gray-100"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset Form
                </Button>
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white shadow-md hover:shadow-lg transition-all"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Submit Application
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Footer Note */}
      <div className="text-center text-xs text-gray-500 pb-6">
        <p>University Vehicle Reservation System | For official university business only</p>
        <p className="mt-1">Contact Transport Office: transport@university.lk | +94 XX XXX XXXX</p>
      </div>
    </div>
  );
}