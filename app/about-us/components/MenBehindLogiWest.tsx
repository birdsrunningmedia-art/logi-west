import React from "react";
import TeamCard from "./TeamCard";

const leadership = [
  {
    name: "Yekini Abdulwahab",
    role: "Founder & Chief Executive Officer",
    note: "Logistics industry veteran with over two decades of experience in maritime operations, cross-border freight, and large-scale supply chain management across Sub-Saharan Africa.",
    image: "/images/yekin.webp",
  },
  {
    name: "Korty",
    role: "Chief Marketing Officer",
    note: "Leads brand strategy, partnerships, and market expansion, with a strong focus on positioning the company as a trusted logistics partner across Nigeria and West Africa.",
    image: "/images/korty.webp",
  },
  {
    name: "SamKez",
    role: "Chief Technology Officer",
    note: "Oversees the company’s digital infrastructure and innovation, building scalable technology systems that power modern logistics operations and data-driven decision making.",
    image: "/images/samkez.webp",
  },
];

export default function MenBehindLogiWest() {
  return (
    <section className="flex flex-col gap-16 md:py-20 py-10 px-8 md:px-16">
      <div className="flex flex-col gap-2 items-center">
        <h2 className="text-3xl font-bold text-brand-blue">
          The Minds Behind LogiWest
        </h2>
        <p className="text-brand-blue">
          Our leadership combines decades of international logistics expertise
          with deep local knowledge.
        </p>
      </div>

      <div className="flex md:flex-row flex-col gap-8">
        {leadership.map((leader) => (
          <TeamCard
            key={leader.name}
            name={leader.name}
            role={leader.role}
            image={leader.image}
            note={leader.note}
          />
        ))}
      </div>
    </section>
  );
}
