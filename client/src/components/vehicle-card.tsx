import { Vehicle } from "@/lib/mockData";
import { Users, Briefcase, Fuel, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";

interface VehicleCardProps {
  vehicle: Vehicle;
  featured?: boolean;
}

export default function VehicleCard({ vehicle, featured = false }: VehicleCardProps) {
  return (
    <Card className={`group overflow-hidden border-border/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${featured ? 'h-full flex flex-col' : ''}`}>
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
        <img 
          src={vehicle.image} 
          alt={vehicle.name} 
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="backdrop-blur-md bg-white/80 text-foreground font-semibold">
            {vehicle.category}
          </Badge>
        </div>
        {vehicle.fuel === "Electric" && (
          <div className="absolute top-4 right-4">
            <Badge className="bg-green-500 text-white border-none flex items-center gap-1">
              <Zap className="w-3 h-3" /> Electric
            </Badge>
          </div>
        )}
      </div>
      
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-display font-bold text-lg md:text-xl text-foreground group-hover:text-primary transition-colors">
              {vehicle.name}
            </h3>
            <p className="text-muted-foreground text-sm">{vehicle.transmission} • {vehicle.features[0]}</p>
          </div>
          <div className="text-right">
            <span className="block font-bold text-xl text-primary">${vehicle.price}</span>
            <span className="text-xs text-muted-foreground">/ day</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pb-4">
        <div className="grid grid-cols-3 gap-2 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-2 bg-secondary/50 p-2 rounded justify-center">
            <Users className="w-4 h-4" />
            <span>{vehicle.passengers}</span>
          </div>
          <div className="flex items-center gap-2 bg-secondary/50 p-2 rounded justify-center">
            <Briefcase className="w-4 h-4" />
            <span>{vehicle.luggage}</span>
          </div>
          <div className="flex items-center gap-2 bg-secondary/50 p-2 rounded justify-center">
            <Fuel className="w-4 h-4" />
            <span>{vehicle.fuel}</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className={`${featured ? 'mt-auto' : ''}`}>
        <Link href={`/booking?vehicle=${vehicle.id}`} className="w-full">
          <Button className="w-full font-semibold bg-primary hover:bg-primary/90 text-white">
            Book Now
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
