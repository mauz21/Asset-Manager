import { useState } from "react";
import { CalendarIcon, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format, addDays } from "date-fns";
import { LOCATIONS } from "@/lib/mockData";
import { useLocation } from "wouter";

export default function SearchBar({ className }: { className?: string }) {
  const [_, setLocation] = useLocation();
  const [pickupDate, setPickupDate] = useState<Date>(new Date());
  const [returnDate, setReturnDate] = useState<Date>(addDays(new Date(), 3));
  const [pickupLoc, setPickupLoc] = useState(LOCATIONS[0]);

  const handleSearch = () => {
    setLocation(`/fleet?pickup=${encodeURIComponent(pickupLoc)}&date=${pickupDate.toISOString()}`);
  };

  return (
    <div className={`bg-white rounded-xl shadow-2xl p-4 md:p-6 border border-border/50 max-w-5xl mx-auto w-full ${className}`}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        
        {/* Location Select */}
        <div className="space-y-2 md:col-span-1">
          <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1">Pick-up Location</label>
          <Select value={pickupLoc} onValueChange={setPickupLoc}>
            <SelectTrigger className="h-12 border-border/60 bg-secondary/20 focus:ring-primary focus:border-primary">
              <div className="flex items-center gap-2 text-left truncate">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <SelectValue placeholder="Select location" />
              </div>
            </SelectTrigger>
            <SelectContent>
              {LOCATIONS.map((loc) => (
                <SelectItem key={loc} value={loc}>{loc}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Date Pickers */}
        <div className="space-y-2 md:col-span-1">
          <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1">Pick-up Date</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className="w-full h-12 justify-start text-left font-normal border-border/60 bg-secondary/20 hover:bg-secondary/40"
              >
                <CalendarIcon className="mr-2 h-4 w-4 text-primary" />
                {pickupDate ? format(pickupDate, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={pickupDate}
                onSelect={(d) => d && setPickupDate(d)}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2 md:col-span-1">
          <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1">Return Date</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className="w-full h-12 justify-start text-left font-normal border-border/60 bg-secondary/20 hover:bg-secondary/40"
              >
                <CalendarIcon className="mr-2 h-4 w-4 text-primary" />
                {returnDate ? format(returnDate, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={returnDate}
                onSelect={(d) => d && setReturnDate(d)}
                initialFocus
                fromDate={pickupDate}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Search Button */}
        <div className="md:col-span-1">
          <Button 
            className="w-full h-12 text-lg font-bold bg-accent hover:bg-accent/90 text-white shadow-lg hover:shadow-orange-500/20 transition-all"
            onClick={handleSearch}
          >
            Find Vehicle
          </Button>
        </div>
      </div>
    </div>
  );
}
