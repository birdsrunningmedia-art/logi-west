import React from "react";
const stats = [
  {
    id: 1,
    title: "Delivered",
    stat: "12M+",
  },
  {
    id: 2,
    title: "Countries",
    stat: "190+",
  },
  {
    id: 3,
    title: "Partners",
    stat: "2.5k",
  },
  {
    id: 4,
    title: "Expert Staff",
    stat: "500+",
  },
];

export default function MobileStatCard() {
  return (
    <section className="md:hidden grid grid-cols-2 gap-4 p-6 bg-brand-white text-brand-blue">
      {stats.map((stat) => (
        <div key={stat.id} className="bg-brand-ash p-4 rounded-xl border-brand-blue border-2 border-opacity-10">
          <h3 className="font-medium text-sm">{stat.title}</h3>
          <p className="font-black text-2xl">{stat.stat}</p>
        </div>
      ))}
    </section>
  );
}
