"use client";

import React from "react";
import {
  Barrel,
  Wheat,
  Hammer,
  Factory,
  ShoppingCart,
  Cpu,
} from "lucide-react";
import Image from "next/image";

const sectors = [
  {
    title: "Oil & Gas",
    description:
      "Complex project logistics for energy infrastructure, including heavy-lift transport, safety-critical materials, and rig mobilization.",
    image: "/images/oil-and-gas.webp",
    link: "#",
    icon: Barrel,
    bg: "orange",
  },
  {
    title: "Agriculture",
    description:
      "Reliable transportation of agricultural products, machinery, and inputs. From farm equipment to perishable goods requiring temperature-controlled logistics.",
    image: "/images/agriculture.webp",
    link: "#",
    icon: Wheat,
    bg: "orange",
  },
  {
    title: "Construction",
    description:
      "Heavy equipment transport and construction material logistics, ensuring machinery, steel, and project materials arrive on schedule for critical builds.",
    image: "/images/construction.webp",
    link: "#",
    icon: Hammer,
    bg: "orange",
  },
  {
    title: "Manufacturing",
    description:
      "Streamlined supply chain solutions for raw materials, components, and finished goods, helping manufacturers maintain efficient production cycles.",
    image: "/images/manufacturing.webp",
    link: "#",
    icon: Factory,
    bg: "orange",
  },
  {
    title: "Retail",
    description:
      "Fast and dependable logistics for retail distribution, supporting inventory replenishment, seasonal demand spikes, and last-mile delivery networks.",
    image: "/images/retail.webp",
    link: "#",
    icon: ShoppingCart,
    bg: "orange",
  },
  {
    title: "Technology",
    description:
      "Secure transport for high-value electronics, data center equipment, and sensitive technology infrastructure requiring careful handling.",
    image: "/images/technology.webp",
    link: "#",
    icon: Cpu,
    bg: "blue",
  },
];

export default function SectorsWeServe() {
  return (
    <section className="flex flex-col gap-12 sm:p-20 p-6">
      <div>
        <h2 className="text-brand-black text-3xl font-bold">
          Sectors We Serve
        </h2>
        <div className="bg-brand-black h-1 w-16 mt-2"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {sectors.map((sector, index) => {
          const Icon = sector.icon;

          return (
            <div
              key={sector.title}
              className="bg-white flex flex-col gap-6 rounded-xl shadow-sm overflow-hidden border hover:shadow-md transition"
            >
              {/* Image */}
              <div className="relative w-full h-[180px]">
                <Image
                  src={sector.image}
                  alt={sector.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                  priority={index === 0}
                  className="object-cover"
                />

                {/* Icon */}
                <div
                  className={`absolute bottom-4 left-4 p-2 rounded-xl ${
                    sector.bg === "blue"
                      ? "bg-brand-blue"
                      : "bg-brand-orange"
                  }`}
                >
                  <Icon size={32} className="text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col gap-4">
                <h3 className="font-bold text-xl text-brand-black">
                  {sector.title}
                </h3>

                <p className="text-sm text-gray-600">
                  {sector.description}
                </p>

                <a
                  href={sector.link}
                  className="text-sm font-bold text-brand-black hover:underline w-fit"
                >
                  Learn More →
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}