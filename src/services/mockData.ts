import type { Flight } from "../types/flight.types";


const airlines = [
  { name: "IndiGo", code: "6E" },
  { name: "Air India", code: "AI" },
  { name: "Vistara", code: "UK" },
  { name: "SpiceJet", code: "SG" },
  { name: "Akasa Air", code: "QP" },
];

export const mockFlights: Flight[] = Array.from({ length: 30 }, (_, i) => {
  const airline = airlines[i % airlines.length];

  return {
    id: String(i + 1),
    airline: airline.name,
    airlineCode: airline.code,
    flightNumber: `${airline.code}-${100 + i}`,
    origin: "DEL",
    destination: "BOM",
    departureTime: `${6 + (i % 12)}:00`,
    arrivalTime: `${8 + (i % 12)}:10`,
    duration: "2h 10m",
    price: 4500 + i * 150,
    stops: i % 3 === 0 ? 1 : 0,
  };
});
