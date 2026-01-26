import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Clock } from "lucide-react";

export default function Dashboard() {
  const mockBookings = [
    {
      id: "BK-7829",
      vehicle: "Mercedes-Benz S-Class",
      status: "Upcoming",
      date: "Oct 24 - Oct 27, 2024",
      pickup: "Los Angeles International Airport (LAX)",
      total: 750,
      driver: "Assigned (John D.)"
    },
    {
      id: "BK-6621",
      vehicle: "Range Rover Sport",
      status: "Completed",
      date: "Sep 12 - Sep 15, 2024",
      pickup: "San Francisco International Airport (SFO)",
      total: 540,
      driver: "Self-Drive"
    }
  ];

  return (
    <Layout>
      <div className="bg-secondary/30 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white text-2xl font-bold">
              JD
            </div>
            <div>
              <h1 className="text-3xl font-bold">Welcome back, John</h1>
              <p className="text-muted-foreground">Manage your bookings and preferences.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-xl font-bold mb-6">Your Bookings</h2>
              <div className="space-y-4">
                {mockBookings.map((booking) => (
                  <Card key={booking.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg font-bold">{booking.vehicle}</CardTitle>
                          <p className="text-sm text-muted-foreground mt-1">Ref: {booking.id}</p>
                        </div>
                        <Badge variant={booking.status === "Upcoming" ? "default" : "secondary"}>
                          {booking.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mt-4">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>{booking.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span className="truncate">{booking.pickup}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span>{booking.driver}</span>
                        </div>
                        <div className="flex items-center gap-2 font-bold text-foreground">
                          <span>Total: ${booking.total}</span>
                        </div>
                      </div>
                      
                      {booking.status === "Upcoming" && (
                        <div className="flex gap-3 mt-6">
                          <Button variant="outline" size="sm">Modify</Button>
                          <Button variant="destructive" size="sm">Cancel</Button>
                          <Button size="sm" className="ml-auto">View Details</Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Account Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div>
                  <label className="text-xs text-muted-foreground uppercase font-bold">Email</label>
                  <p>john.doe@example.com</p>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground uppercase font-bold">Phone</label>
                  <p>+1 (555) 123-4567</p>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground uppercase font-bold">License Status</label>
                  <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50 mt-1">Verified</Badge>
                </div>
                <Button variant="outline" className="w-full mt-2">Edit Profile</Button>
              </CardContent>
            </Card>

            <Card className="bg-primary text-primary-foreground border-none">
              <CardHeader>
                <CardTitle className="text-lg">Need Assistance?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-primary-foreground/80 mb-4 text-sm">
                  Our concierge team is available 24/7 to help with your reservation.
                </p>
                <Button variant="secondary" className="w-full font-bold">
                  Contact Support
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
