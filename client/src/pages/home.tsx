import Layout from "@/components/layout";
import SearchBar from "@/components/search-bar";
import VehicleCard from "@/components/vehicle-card";
import { VEHICLES } from "@/lib/mockData";
import heroBg from "@/assets/hero-bg.jpg";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Clock, Star } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const featuredVehicles = VEHICLES.slice(0, 3);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Luxury car on coastal road" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </div>

        <div className="container relative z-10 px-4 pt-20">
          <div className="max-w-3xl mb-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 leading-tight drop-shadow-lg">
              Drive the <span className="text-accent">Extraordinary</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-xl font-light">
              Experience the thrill of the world's finest fleet. From executive sedans to high-performance sports cars.
            </p>
          </div>
          
          <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl hover:bg-secondary/30 transition-colors">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-2">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold">Premium Insurance</h3>
              <p className="text-muted-foreground">Comprehensive coverage for peace of mind on every journey.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl hover:bg-secondary/30 transition-colors">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-2">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold">24/7 Concierge</h3>
              <p className="text-muted-foreground">Round-the-clock support for booking, roadside assistance, and more.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl hover:bg-secondary/30 transition-colors">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-2">
                <Star className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold">Pristine Fleet</h3>
              <p className="text-muted-foreground">Meticulously maintained vehicles less than 12 months old.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Vehicles</h2>
              <p className="text-muted-foreground">Hand-picked for the ultimate driving experience.</p>
            </div>
            <Link href="/fleet">
              <Button variant="outline" className="hidden md:flex gap-2">
                View Full Fleet <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} featured />
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link href="/fleet">
              <Button variant="outline" className="w-full">View Full Fleet</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 transform translate-x-20" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready for your next journey?</h2>
          <p className="text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
            Book now and get free delivery to your hotel or airport terminal.
          </p>
          <Link href="/fleet">
            <Button size="lg" className="bg-accent text-white hover:bg-accent/90 text-lg px-8 py-6 h-auto shadow-xl hover:shadow-2xl transition-all">
              Start Your Booking
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
