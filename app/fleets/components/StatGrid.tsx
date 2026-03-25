import React from "react";
import { getFleetActiveBarge } from "@/lib/fleet-actions/fleet-barges";
import { getFleetActiveTruck } from "@/lib/fleet-actions/fleet-trucks";
import { getMonthlyTonnage } from "@/lib/fleet-actions/fleet-monthly-tonnage";
import { Truck, Sailboat, Box, Timer } from "lucide-react";

export default async function StatGrid() {
  const { totalBarge } = await getFleetActiveBarge();
  const { totalTruck } = await getFleetActiveTruck();
  const { total } = await getMonthlyTonnage();

  const cards = [
    {
      icon: Truck,
      title: "Trucks Online",
      value: totalTruck,
      stats: "+12% vs last month",
      trend: "up",
    },
    {
      icon: Sailboat,
      title: "Barges Active",
      value: totalBarge,
      stats: "98% Utilization",
      trend: "up",
    },
    {
      icon: Box,
      title: "Monthly Tonnage",
      value: total,
      stats: "MT Delivered",
      trend: "none",
    },
    {
      icon: Timer,
      title: "Avg Delivery Time",
      value: "14.2h",
      stats: "-2.4h reduction",
      trend: "down",
    },
  ];

  return (
    <section className="py-8 p-4">
      <div className="grid sm:grid-cols-2 grid-cols-1 lg:grid-cols-4 gap-8">
        {cards.map((card) => (
          <div key={card.title} className="p-8 bg-brand-white rounded-xl">
            <div className="flex justify-between">
              <p className="text-[#64748B] text-sm">{card.title}</p>
              <card.icon className="text-[#003366]" />
            </div>

            <p className="text-brand-black text-3xl font-bold">{card.value}</p>
            <p
              className={`${card.trend == "up" ? "text-green-500" : "text-gray-500"}`}
            >
              {card.stats}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
