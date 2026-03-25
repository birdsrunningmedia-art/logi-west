import React from "react";
import Image from "next/image";
import {
  Truck,
  Ship,
  Anchor,
  Warehouse,
  Network,
  PackageCheck,
} from "lucide-react";

const services = [
  {
    icon: Truck,
    title: "Freight Transportation",
    description:
      "Reliable road freight services including full truckload (FTL) and less-than-truckload (LTL), ensuring efficient cargo movement across regional and international routes.",
    link: "#",
    image: "/images/trucks.webp",
  },
  {
    icon: Ship,
    title: "Cargo Shipping",
    description:
      "End-to-end ocean and sea freight solutions for containerized, bulk, and specialized cargo, connecting global ports with reliable transit schedules.",
    link: "#",
    image: "/images/freight-transport.webp",
  },
  {
    icon: Anchor,
    title: "Barge Logistics",
    description:
      "Cost-effective inland waterway transport for bulk commodities and heavy cargo, optimizing river and coastal shipping routes.",
    link: "#",
    image: "/images/barge.webp",
  },
  {
    icon: Warehouse,
    title: "Warehousing",
    description:
      "Secure storage facilities with inventory management, cross-docking, and distribution support to keep your goods organized and accessible.",
    link: "#",
    image: "/images/smart-warehouse.webp",
  },
  {
    icon: Network,
    title: "Supply Chain Management",
    description:
      "Strategic planning and coordination of sourcing, transportation, and distribution to optimize efficiency across your entire supply chain.",
    link: "#",
    image: "/images/retail.webp",
  },
  {
    icon: PackageCheck,
    title: "Last-Mile Delivery",
    description:
      "Fast and reliable final-mile delivery solutions ensuring packages reach customers safely, efficiently, and on time.",
    link: "#",
    image: "/images/forklift.webp",
  },
];

export default function OurSpecializedCapabilities() {
  return (
    <section className="md:py-20 py-10 px-4 md:px-8 flex flex-col md:gap-8 gap-4 ">
      <div>
        <div className="flex flex-col items-center">
          <h2 className="font-bold text-3xl text-brand-black">
            Our Specialized Capabilities
          </h2>
          <div className="h-2 bg-brand-orange min-w-10"></div>
        </div>
        {/* to put a nice underline dash check figma for reference */}
      </div>
      <div className="grid gap-8 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1">
        {services.map((service) => (
          <div
            key={service.title}
            className="bg-white rounded-xl shadow-sm overflow-hidden border hover:shadow-md transition"
          >
            <div className="relative w-full h-[180px]">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
              />
              <div className="bottom-4 left-4 p-2 bg-brand-orange absolute rounded-xl">
                <service.icon size={32} className="text-brand-white" />
              </div>
            </div>

            <div className="p-4 space-y-2">
              <h3 className="font-semibold text-lg text-gray-900">
                {service.title}
              </h3>

              <p className="text-sm text-gray-600">{service.description}</p>

              <a
                href={service.link}
                className="text-sm font-medium text-blue-600 hover:underline"
              >
                Learn More →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
