import React from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";

const coverageCardData = [
  {
    stat: "12+",
    text: "Countries Covered",
  },
  {
    stat: "12+",
    text: "Partner Terminals",
  },
  {
    stat: "24/7",
    text: "Fleet Monitoring",
  },
  {
    stat: "1M+",
    text: "Tons Moved Annually",
  },
];

export default function OperationCoverage() {
  return (
    <section className="grid md:grid-cols-2 grid-cols-1 items-center md:py-20 py-10 md:px-16 px-8">
      {/* map */}
      <div className="flex justify-center items-center bg-brand-ash">
        <div className="relative h-96 min-w-80 max-w-96">
          {/* Background SVG */}
          <div className="absolute inset-0 z-0">
            <img
              className="w-auto md:w-full h-full"
              src="/images/Blank_Map-Africa.svg"
            />
          </div>
          {/* card on top of the map */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-56  z-50 bg-brand-white rounded-xl p-6 bg-opacity-80 flex-col flex gap-4">
            <h3 className="flex gap-3 items-center">
              <MapPin className="text-brand-orange" size={32} />
              <span className="text-brand-blue font-bold">
                Our Regional Hubs
              </span>
            </h3>
            <ul className="flex flex-col gap-4">
              <li>
                <span className="font-bold">Nigeria:</span> Warri (HQ), Lagos,
                Port Harcourt
              </li>
              <li>
                <span className="font-bold">South Africa:</span> Cape Town,
                Johannesburg
              </li>
              <li>
                <span className="font-bold">Liberia:</span> Liberia
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* coverage text */}
      <div className="flex flex-col gap-6">
        <h3 className="text-brand-blue text-3xl font-bold">
          Operational Coverage
        </h3>
        <p className="text-brand-blue text-sm">
          Our network spans the entirety of ECOWAS. We have established deep-
          rooted infrastructure in every major port and border crossing in West
          Africa, ensuring that your cargo moves without administrative
          friction.
        </p>
        <div className="grid grid-cols-2 gap-4">
          {coverageCardData.map((coverage) => (
            <div
              key={coverage.text}
              className="bg-brand-white border-l-8 border-brand-orange rounded-xl p-1 flex flex-col gap-2"
            >
              <h3 className="text-2xl text-brand-blue font-bold">
                {coverage.stat}
              </h3>
              <p className="text-brand-blue text-xs">
                {coverage.text.toLocaleUpperCase()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
