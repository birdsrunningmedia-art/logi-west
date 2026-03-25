import React from "react";
import Image from "next/image";

const fleets = [
  {
    image: "/images/freight-transport.webp",
    title: "Road Freight",
  },
  {
    image: "/images/air-fleet.webp",
    title: "Air Fleet",
  },
  {
    image: "/images/barge.webp",
    title: "Ocean Liners",
  },
  {
    image: "/images/smart-warehouse.webp",
    title: "Last Mile",
  },
];

export default function OurFleetMobile() {
  return (
    <section className="text-brand-blue py-12 flex flex-col gap-6 p-6 sm:hidden">
      <div>
        <h2 className="text-2xl font-extrabold text-[#003366]">
          Our Fleet
        </h2>
        <p className="text-[#64748B]">
          State-of-the-art transport for every load.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {fleets.map((fleet) => (
          <div
            key={fleet.title}
            className="group relative h-24 overflow-hidden rounded-2xl border border-brand-white/20"
          >
            {/* Image */}
            <Image
              src={fleet.image}
              alt={fleet.title}
              fill
              sizes="(max-width: 768px) 50vw, 200px"
              className="object-cover transition duration-500 group-hover:scale-105"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

            {/* Title */}
            <div className="absolute bottom-2 left-5 right-5">
              <h3 className="text-xs font-bold text-white">
                {fleet.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}