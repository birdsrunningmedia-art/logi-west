import React from "react";
import LearnMoreCardProps from "./LearnMoreCard";

const learMoreCardData = [
  {
    id: "1",
    title: "Freight Forwarding",
    description:
      "Global reach with local expertise. We manage complex customs and cross-border logistics seamlessly.",
    image: "/images/trucks.webp",
    link: "/",
  },
  {
    id: "2",
    title: "Freight Forwarding",
    description:
      "Global reach with local expertise. We manage complex customs and cross-border logistics seamlessly.",
    image: "/images/barge.webp",
    link: "/",
  },
  {
    id: "3",
    title: "Freight Forwarding",
    description:
      "Global reach with local expertise. We manage complex customs and cross-border logistics seamlessly.",
    image: "/images/forklift.webp",
    link: "/",
  },
];

export default function WhatWeDo() {
  return (
    <section className="hidden px-4 py-24 text-brand-black lg:flex flex-col gap-16">
      <div className="flex flex-col items-center gap-4">
        <span className="font-bold text-[14px]">{`WHAT WE DO`}</span>
        <h2 className="text-4xl font-black">World-Class Logistics Services</h2>
        <p className="max-w-2xl text-center">
          We offer comprehensive solutions to handle your cargo across land, sea
          and air with the highest efficiency
        </p>
      </div>

      <div className="flex gap-8">
        {learMoreCardData.map((data) => (
          <LearnMoreCardProps
            key={data.id}
            title={data.title}
            link={data.link}
            description={data.description}
            image={data.image}
          />
        ))}
      </div>
    </section>
  );
}
