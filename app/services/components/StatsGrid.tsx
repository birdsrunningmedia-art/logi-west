import React from "react";

const stats = [
  {
    stat: "15k+",
    note: "Delivery Monthly",
  },
  {
    stat: "450+",
    note: "FLEET ASSETS",
  },
  {
    stat: "24/7",
    note: "ACTIVE SUPPORT",
  },
  {
    stat: "100%",
    note: "SECURE CARGO",
  },
];

export default function StatsGrid() {
  return (
    <section className="bg-brand-black grid grid-cols-2 md:grid-cols-4 md:py-16 py-8 gap-4">
      {stats.map((stat) => (
        <div key={stat.stat} className="w-full flex-col flex items-center">
          <h4 className="text-brand-orange text-4xl font-bold">{stat.stat}</h4>
          <p className="text-brand-ash text-sm">{stat.note}</p>
        </div>
      ))}
    </section>
  );
}
