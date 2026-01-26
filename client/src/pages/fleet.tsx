import Layout from "@/components/layout";
import VehicleCard from "@/components/vehicle-card";
import { VEHICLES } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";
import { Filter } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Fleet() {
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const categories = Array.from(new Set(VEHICLES.map(v => v.category)));

  const handleCategoryChange = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const filteredVehicles = VEHICLES.filter(v => {
    const matchesPrice = v.price >= priceRange[0] && v.price <= priceRange[1];
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(v.category);
    return matchesPrice && matchesCategory;
  });

  const FilterContent = () => (
    <div className="space-y-8">
      <div>
        <h3 className="font-bold mb-4 text-lg">Vehicle Type</h3>
        <div className="space-y-3">
          {categories.map(category => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox 
                id={category} 
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => handleCategoryChange(category)}
              />
              <label
                htmlFor={category}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                {category}
              </label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-bold mb-4 text-lg">Price / Day</h3>
        <div className="px-2">
          <Slider 
            defaultValue={[0, 1000]} 
            max={1000} 
            step={10} 
            value={priceRange} 
            onValueChange={setPriceRange}
            className="mb-4"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}+</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Layout>
      <div className="bg-secondary/30 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Our Fleet</h1>
          <p className="text-muted-foreground">Choose from our exclusive collection of premium vehicles.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Trigger */}
          <div className="lg:hidden mb-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="w-full flex gap-2">
                  <Filter className="w-4 h-4" /> Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="py-6">
                  <h2 className="text-xl font-bold mb-6">Filters</h2>
                  <FilterContent />
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0 space-y-8">
            <FilterContent />
          </aside>

          {/* Grid */}
          <div className="flex-grow">
            {filteredVehicles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredVehicles.map(vehicle => (
                  <VehicleCard key={vehicle.id} vehicle={vehicle} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-secondary/20 rounded-xl">
                <h3 className="text-xl font-bold mb-2">No vehicles found</h3>
                <p className="text-muted-foreground">Try adjusting your filters to see more options.</p>
                <Button 
                  variant="link" 
                  onClick={() => { setPriceRange([0, 1000]); setSelectedCategories([]); }}
                  className="mt-4"
                >
                  Clear all filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
