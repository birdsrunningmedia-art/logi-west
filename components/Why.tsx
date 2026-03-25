import React from "react";
import { Shield, Gauge } from "lucide-react";
import ReviewCard from "./ReviewCard";

const whyData = [
  {
    icon: Shield,
    title: "Maximum Security",
    description:
      "All shipments are insured and monitored by 24/7 security protocols and transit escorts where needed.",
  },
  {
    icon: Gauge,
    title: "On-Time Delivery",
    description:
      "We optimize routes using AI-driven route mapping to ensure your cargo arrives on schedule, every time.",
  },
];

export default function Why() {
  return (
    <section className="text-brand-black py-24 px-4 sm:block hidden">
      <div className="grid grid-cols-2 gap-20">
        {/* left section */}
        <div className="flex flex-col">
          <div className="flex flex-col gap-4">
            <span className="text-[14px]">Why Logi-Tech</span>
            <h3 className="text-4xl">The Partner You Can Trust</h3>
          </div>

          <div className="flex flex-col gap-8 pt-8">
            {whyData.map((data) => (
              <div key={data.title} className="flex gap-4 items-center">
                <div className="bg-brand-white text-brand-black rounded-md p-2">
                  <data.icon className="min-h-8 min-w-8   " />
                </div>

                <div>
                  <h4 className="text-2xl font-bold">{data.title}</h4>
                  <p>{`"${data.description}"`}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* right section */}
        <div>
          <ReviewCard
            name="Acapella Anyawu"
            rating={5}
            review="My only transpoerter till I die"
          />
        </div>
      </div>
    </section>
  );
}
