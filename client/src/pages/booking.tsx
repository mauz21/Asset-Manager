import Layout from "@/components/layout";
import { useState, useEffect } from "react";
import { useLocation, useSearch } from "wouter";
import { VEHICLES, Vehicle, LOCATIONS } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Check, ChevronRight, AlertCircle, Shield, User, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const STEPS = ["Vehicle", "Add-ons", "Details", "Payment"];

export default function Booking() {
  const [location, setLocation] = useLocation();
  const search = useSearch();
  const { toast } = useToast();
  const searchParams = new URLSearchParams(search);
  const vehicleId = searchParams.get("vehicle");

  const [currentStep, setCurrentStep] = useState(0);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  
  // Booking State
  const [bookingData, setBookingData] = useState({
    pickupLoc: LOCATIONS[0],
    returnLoc: LOCATIONS[0],
    pickupDate: "",
    returnDate: "",
    withDriver: false,
    insurance: "basic" as "basic" | "premium",
    driverName: "",
    driverEmail: "",
    driverPhone: "",
    paymentMethod: "card"
  });

  const [isCheckingDriver, setIsCheckingDriver] = useState(false);
  const [driverAvailable, setDriverAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    if (vehicleId) {
      const vehicle = VEHICLES.find(v => v.id === vehicleId);
      if (vehicle) {
        setSelectedVehicle(vehicle);
        setCurrentStep(1); // Skip to addons if vehicle pre-selected
      }
    }
  }, [vehicleId]);

  const calculateTotal = () => {
    if (!selectedVehicle) return 0;
    let total = selectedVehicle.price * 3; // Mocking 3 days
    if (bookingData.withDriver) total += 150 * 3; // Driver cost
    if (bookingData.insurance === "premium") total += 50 * 3;
    return total;
  };

  const handleNext = async () => {
    if (currentStep === 1 && bookingData.withDriver) {
      // Simulate driver check
      setIsCheckingDriver(true);
      setTimeout(() => {
        setIsCheckingDriver(false);
        setDriverAvailable(true); // Mock availability
        setCurrentStep(prev => prev + 1);
      }, 1500);
      return;
    }
    
    if (currentStep === 3) {
      toast({
        title: "Booking Confirmed!",
        description: "Your reservation has been successfully processed.",
      });
      setTimeout(() => setLocation("/dashboard"), 2000);
      return;
    }

    setCurrentStep(prev => prev + 1);
  };

  const renderStepContent = () => {
    switch(currentStep) {
      case 0: // Vehicle Selection (if not selected)
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {VEHICLES.map(v => (
               <div key={v.id} 
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${selectedVehicle?.id === v.id ? 'border-primary bg-primary/5 ring-2 ring-primary' : 'hover:border-primary/50'}`}
                    onClick={() => setSelectedVehicle(v)}
               >
                 <div className="flex gap-4">
                   <img src={v.image} alt={v.name} className="w-24 h-16 object-cover rounded" />
                   <div>
                     <h4 className="font-bold">{v.name}</h4>
                     <p className="text-sm text-muted-foreground">${v.price}/day</p>
                   </div>
                 </div>
               </div>
             ))}
             <Button className="md:col-span-2 mt-4" disabled={!selectedVehicle} onClick={() => setCurrentStep(1)}>
                Continue
             </Button>
          </div>
        );
      
      case 1: // Add-ons (Driver & Insurance)
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8">
            <div className="space-y-4">
              <h3 className="text-xl font-bold">Chauffeur Service</h3>
              <div 
                className={`flex items-start gap-4 p-4 border rounded-xl cursor-pointer transition-all ${!bookingData.withDriver ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-border opacity-60'}`}
                onClick={() => setBookingData({...bookingData, withDriver: false})}
              >
                <div className="mt-1"><div className={`w-5 h-5 rounded-full border flex items-center justify-center ${!bookingData.withDriver ? 'border-primary' : 'border-gray-400'}`}>{!bookingData.withDriver && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}</div></div>
                <div>
                  <h4 className="font-bold">Self-Drive</h4>
                  <p className="text-sm text-muted-foreground">Standard rental. You drive the vehicle.</p>
                </div>
              </div>

              <div 
                className={`flex items-start gap-4 p-4 border rounded-xl cursor-pointer transition-all ${bookingData.withDriver ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-border'}`}
                onClick={() => setBookingData({...bookingData, withDriver: true})}
              >
                <div className="mt-1"><div className={`w-5 h-5 rounded-full border flex items-center justify-center ${bookingData.withDriver ? 'border-primary' : 'border-gray-400'}`}>{bookingData.withDriver && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}</div></div>
                <div>
                  <h4 className="font-bold flex items-center gap-2">Professional Chauffeur <span className="text-xs bg-accent text-white px-2 py-0.5 rounded-full">Recommended</span></h4>
                  <p className="text-sm text-muted-foreground">Relax while our vetted professional takes the wheel. Includes meet & greet.</p>
                  <p className="font-bold text-primary mt-1">+$150/day</p>
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <h3 className="text-xl font-bold">Insurance Coverage</h3>
              <RadioGroup value={bookingData.insurance} onValueChange={(val: any) => setBookingData({...bookingData, insurance: val})}>
                <div className={`flex items-center space-x-2 border p-4 rounded-lg ${bookingData.insurance === 'basic' ? 'border-primary bg-primary/5' : ''}`}>
                  <RadioGroupItem value="basic" id="basic" />
                  <Label htmlFor="basic" className="flex-1 cursor-pointer">
                    <div className="flex justify-between">
                      <span className="font-bold">Basic Cover</span>
                      <span className="text-muted-foreground">Included</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Standard liability and collision damage waiver with excess.</p>
                  </Label>
                </div>
                <div className={`flex items-center space-x-2 border p-4 rounded-lg ${bookingData.insurance === 'premium' ? 'border-primary bg-primary/5' : ''}`}>
                  <RadioGroupItem value="premium" id="premium" />
                  <Label htmlFor="premium" className="flex-1 cursor-pointer">
                    <div className="flex justify-between">
                      <span className="font-bold flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /> Premium Protection</span>
                      <span className="font-bold">+$50/day</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Zero excess, tires & glass coverage, personal accident insurance.</p>
                  </Label>
                </div>
              </RadioGroup>
            </div>
            
            <Button onClick={handleNext} className="w-full h-12 text-lg" disabled={isCheckingDriver}>
              {isCheckingDriver ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Checking Availability...</> : "Continue to Details"}
            </Button>
          </div>
        );

      case 2: // Details
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="space-y-2">
                 <Label>First Name</Label>
                 <Input placeholder="John" value={bookingData.driverName} onChange={(e) => setBookingData({...bookingData, driverName: e.target.value})} />
               </div>
               <div className="space-y-2">
                 <Label>Last Name</Label>
                 <Input placeholder="Doe" />
               </div>
               <div className="space-y-2">
                 <Label>Email</Label>
                 <Input type="email" placeholder="john@example.com" value={bookingData.driverEmail} onChange={(e) => setBookingData({...bookingData, driverEmail: e.target.value})} />
               </div>
               <div className="space-y-2">
                 <Label>Phone</Label>
                 <Input type="tel" placeholder="+1 (555) 000-0000" value={bookingData.driverPhone} onChange={(e) => setBookingData({...bookingData, driverPhone: e.target.value})} />
               </div>
             </div>

             {bookingData.withDriver && (
               <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg flex gap-3 text-blue-800">
                 <User className="w-5 h-5 shrink-0" />
                 <div className="text-sm">
                   <p className="font-bold">Driver Assignment Pending</p>
                   <p>Your chauffeur details will be shared 24 hours before pickup via email and SMS.</p>
                 </div>
               </div>
             )}

             <Button onClick={handleNext} className="w-full h-12 text-lg">Continue to Payment</Button>
          </div>
        );

      case 3: // Payment
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8">
            <div className="bg-secondary/20 p-6 rounded-xl space-y-4">
              <h3 className="font-bold text-lg">Payment Method</h3>
              <div className="grid gap-4">
                <div className="border p-4 rounded bg-white flex items-center gap-3">
                   <div className="w-4 h-4 rounded-full bg-primary" />
                   <span className="font-bold">Credit Card</span>
                   <div className="ml-auto flex gap-2">
                     <div className="w-8 h-5 bg-gray-200 rounded" />
                     <div className="w-8 h-5 bg-gray-200 rounded" />
                   </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="Card Number" className="col-span-2 bg-white" />
                  <Input placeholder="MM/YY" className="bg-white" />
                  <Input placeholder="CVC" className="bg-white" />
                </div>
              </div>
            </div>
            
            <div className="flex items-start gap-2 text-sm text-muted-foreground">
              <Checkbox id="terms" />
              <label htmlFor="terms" className="leading-tight">
                I agree to the <span className="text-primary underline">Rental Agreement</span> and <span className="text-primary underline">Privacy Policy</span>. 
                {bookingData.withDriver && " I understand the chauffeur service terms."}
              </label>
            </div>

            <Button onClick={handleNext} className="w-full h-12 text-lg bg-accent hover:bg-accent/90">
              Confirm & Pay ${calculateTotal()}
            </Button>
          </div>
        );
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-secondary/20 py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column: Stepper & Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Stepper */}
              <div className="flex justify-between items-center px-4 md:px-12 relative">
                {/* Connector Line */}
                <div className="absolute left-12 right-12 top-1/2 h-0.5 bg-gray-200 -z-10" />
                
                {STEPS.map((step, idx) => (
                  <div key={step} className="flex flex-col items-center gap-2 bg-secondary/20 md:bg-transparent">
                    <div 
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                        idx <= currentStep ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {idx < currentStep ? <Check className="w-4 h-4" /> : idx + 1}
                    </div>
                    <span className={`text-xs font-medium ${idx <= currentStep ? 'text-primary' : 'text-muted-foreground'}`}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>

              {/* Main Form Content */}
              <Card className="border-none shadow-xl">
                <CardContent className="p-6 md:p-8">
                  <h2 className="text-2xl font-bold mb-6">{STEPS[currentStep]}</h2>
                  {renderStepContent()}
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24 shadow-lg border-none overflow-hidden">
                <CardHeader className="bg-foreground text-white py-4">
                  <CardTitle className="text-lg">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  {selectedVehicle ? (
                    <>
                      <div className="flex gap-4">
                        <img src={selectedVehicle.image} className="w-20 h-14 object-cover rounded bg-white" alt="Car" />
                        <div>
                          <h4 className="font-bold">{selectedVehicle.name}</h4>
                          <p className="text-xs text-muted-foreground">{selectedVehicle.category}</p>
                        </div>
                      </div>
                      
                      <Separator />
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Rental (3 days)</span>
                          <span>${selectedVehicle.price * 3}</span>
                        </div>
                        
                        {bookingData.withDriver && (
                          <div className="flex justify-between text-primary font-medium">
                            <span>Chauffeur Service</span>
                            <span>$450</span>
                          </div>
                        )}
                        
                        {bookingData.insurance === "premium" && (
                          <div className="flex justify-between">
                            <span>Premium Insurance</span>
                            <span>$150</span>
                          </div>
                        )}
                        
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Taxes & Fees</span>
                          <span>$45</span>
                        </div>
                      </div>
                      
                      <Separator />
                      
                      <div className="flex justify-between text-xl font-bold">
                        <span>Total</span>
                        <span>${calculateTotal()}</span>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <p>Select a vehicle to view summary</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

          </div>
        </div>
      </div>
    </Layout>
  );
}
