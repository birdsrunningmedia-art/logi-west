import React from "react";
import { Globe, Shield } from "lucide-react";

const whyIndustries = [
  {
    icon: Globe,
    title: "Global Infrastructure",
    description:
      "Network covering over 150 countries with dedicated local agents specialized in regional compliance.",
  },
  {
    icon: Shield,
    title: "Compliance Experts",
    description:
      "Adherence to ISO, HSE, and international shipping standards ensures your cargo is always sage and legal.",
  },
  {
    icon: Shield,
    title: "Real-time Visibility",
    description:
      "Advanced satellite tracking for all shipments provides 24/7 visibility into your global supply chain.",
  },
];

export default function WhyIndustriesChoose() {
  return (
    <section className="bg-brand-blue text-brand-white md:p-20 p-10 flex flex-col md:gap-16 gap-8">
      <div className="flex flex-col items-center gap-4">
        <h2 className="md:text-4xl text-3xl font-bold">
          Why Industry Leaders Choose Us
        </h2>
        <p className="text-[#DBEAFE]">
          Providing excellence through precision, compliance, and global reach.
        </p>
      </div>

      <div className="flex gap-8 flex-col md:flex-row">
        {whyIndustries.map((why) => (
          <div
            key={why.title}
            className="p-4 flex flex-col gap-4 bg-white/5 border-2 border-brand-white/10 backdrop-blur-sm rounded-xl"
          >
            <why.icon className="" size={32} />
            <h4 className="text-brand-white font-bold text-xl">{why.title}</h4>

            <p className="text-[#DBEAFE] text-sm">{why.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
