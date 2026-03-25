"use client";

import { MapPin, Navigation } from "lucide-react";

export default function LocationCard() {
  const location = "https://www.google.com/maps?q=Ikeja,Lagos,Nigeria";

  return (
    <div className="relative w-full h-[350px] rounded-xl overflow-hidden group">
      {/* Map background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/map-poster.webp')",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-brand-blue/30" />

      {/* Center Map Pin */}
      <div className="absolute inset-0 flex items-center justify-center">
        <MapPin className="text-brand-black w-10 h-10 drop-shadow-lg bg-brand-ash rounded-full p-1" />
      </div>

      {/* Get Location Button */}
      <div className="absolute bottom-4 w-full flex justify-center px-4">
        <a
          href={location}
          target="_blank"
          className="bg-brand-ash text-brand-black px-6 py-3 rounded-md font-medium hover:opacity-90 transition w-full flex justify-center items-center gap-2"
        >
          <Navigation />
          <span>Get Location</span>
        </a>
      </div>
    </div>
  );
}
