import React from "react";
import { Globe, ShieldCheck, Truck, ShieldEllipsis } from "lucide-react";

const list = [
  {
    icon: Globe,
    title: "ISO 9001",
  },
  {
    icon: ShieldCheck,
    title: "IATA Member",
  },
  {
    icon: Truck,
    title: "WALA Partner",
  },
  {
    icon: ShieldEllipsis,
    title: "TAPA Certification",
  },
];

export default function Accreditation() {
  return (
    <section className="flex flex-col items-center gap-6 md:gap-12 md:py-16 py-8 px-5 md:px-10">
      <h2 className="text-sm text-[#64748B] font-bold">
        ACCREDITATION & STRATEGIC PARTNERS
      </h2>
      <div className="grid md:grid-cols-4 grid-cols-2 md:gap-12 gap-6 justify-center items-center">
        {list.map((listItem) => (
          <div key={listItem.title} className="flex gap-3 items-center">
            <div>
              <listItem.icon className="text-[#94A3B8] min-h-8 min-w-8" />
            </div>
            <p className="text-[#94A3B8] text-xl font-bold">{listItem.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
