import { Car, Fuel, Briefcase, Users } from "lucide-react";
import suvImage from "@/assets/suv-white.jpg";
import sedanImage from "@/assets/sedan-black.jpg";
import sportsImage from "@/assets/sports-red.jpg";

export const LOCATIONS = [
  "Los Angeles International Airport (LAX)",
  "San Francisco International Airport (SFO)",
  "Miami International Airport (MIA)",
  "New York - JFK",
  "Las Vegas - McCarran",
];

export interface Vehicle {
  id: string;
  name: string;
  category: "SUV" | "Sedan" | "Sports" | "Luxury";
  price: number;
  image: string;
  passengers: number;
  luggage: number;
  transmission: "Automatic" | "Manual";
  fuel: "Petrol" | "Hybrid" | "Electric";
  features: string[];
}

export const VEHICLES: Vehicle[] = [
  {
    id: "1",
    name: "Range Rover Sport",
    category: "SUV",
    price: 180,
    image: suvImage,
    passengers: 5,
    luggage: 4,
    transmission: "Automatic",
    fuel: "Petrol",
    features: ["GPS Navigation", "Heated Seats", "Bluetooth", "360 Camera"],
  },
  {
    id: "2",
    name: "Mercedes-Benz S-Class",
    category: "Luxury",
    price: 250,
    image: sedanImage,
    passengers: 4,
    luggage: 3,
    transmission: "Automatic",
    fuel: "Hybrid",
    features: ["Chauffeur Ready", "Massage Seats", "Burmester Sound", "Rear Entertainment"],
  },
  {
    id: "3",
    name: "Porsche 911 Carrera",
    category: "Sports",
    price: 350,
    image: sportsImage,
    passengers: 2,
    luggage: 1,
    transmission: "Automatic",
    fuel: "Petrol",
    features: ["Sport Chrono", "Convertible", "Bose Sound", "Launch Control"],
  },
  {
    id: "4",
    name: "BMW X5",
    category: "SUV",
    price: 150,
    image: suvImage, // Reusing for mock
    passengers: 5,
    luggage: 4,
    transmission: "Automatic",
    fuel: "Hybrid",
    features: ["Panoramic Roof", "Apple CarPlay", "Lane Assist"],
  },
  {
    id: "5",
    name: "Audi A8",
    category: "Luxury",
    price: 220,
    image: sedanImage, // Reusing for mock
    passengers: 4,
    luggage: 3,
    transmission: "Automatic",
    fuel: "Petrol",
    features: ["Bang & Olufsen", "Air Suspension", "Matrix LED"],
  },
  {
    id: "6",
    name: "Ferrari Portofino",
    category: "Sports",
    price: 600,
    image: sportsImage, // Reusing for mock
    passengers: 2,
    luggage: 1,
    transmission: "Automatic",
    fuel: "Petrol",
    features: ["V8 Engine", "Convertible Hardtop", "Carbon Ceramics"],
  },
];
