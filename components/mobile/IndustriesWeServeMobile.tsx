import React from "react";
import { BriefcaseMedicalIcon, Tv, ShoppingCart, Factory } from "lucide-react";

const industries = [
  {
    icon: BriefcaseMedicalIcon,
    title: "Healthcare",
  },
  {
    icon: Tv,
    title: "Technology",
  },
  {
    icon: ShoppingCart,
    title: "Retail",
  },
  {
    icon: Factory,
    title: "Manufacturing",
  },
];

export default function IndustriesWeServeMobile() {
  return (
    <section className="flex flex-col items-center gap-8 py-12 p-6 sm:hidden">
      <h2 className="text-brand-blue font-extrabold text-2xl">
        Industries We Serve
      </h2>
      <div className="grid grid-cols-2 gap-4">
        {industries.map((industry) => (
          <div key={industry.title} className="p-16 h-24 flex-col flex gap-4 items-center bg-brand-white rounded-xl justify-center">
            <div>
              <industry.icon className="text-brand-orange" size={32} />
            </div>

            <p className="text-brand-blue font-bold text-sm">{industry.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
