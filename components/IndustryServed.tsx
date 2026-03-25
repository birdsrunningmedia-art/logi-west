import React from "react";
import { Barrel, ShoppingCart, ToolCase, Tractor } from "lucide-react";

const industries = [
  {
    icon: Barrel,
    title: "Oil & Gas",
  },
  {
    icon: ShoppingCart,
    title: "FMCG Retail",
  },
  {
    icon: Tractor,
    title: "Agro-Commodities",
  },
  {
    icon: ToolCase,
    title: "Construction",
  },
];

export default function IndustryServed() {
  return (
    <section className="hidden text-brand-black pt-24 px-4 sm:flex flex-col gap-16">
      {/* first row */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[14px] font-bold">INDUSTRIES SERVED</span>
          <h3 className="font-black text-4xl">Tailored Sector Solutions</h3>
        </div>

        <p className="text-[#475569] w-96">
          {` Whether it's FMCG or Oil & Gas, we have specialized teams ready to manage your sector-specific logistics needs.`}
        </p>
      </div>
      {/* second row */}

      <div className="flex justify-between gap-6 w-full">
        {industries.map((industry) => (
          <div key={industry.title} className="flex flex-col gap-4 p-8 w-full">
            <industry.icon size={22} className="text-brand-orange" />
            <p>{industry.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
