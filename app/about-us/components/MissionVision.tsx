import React from "react";
import { Eye, Target } from "lucide-react";

const missionVision = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To provide seamless, reliable, and innovative logistics solutions that empower businesses across Africa to compete on a global scale through superior operational excellence.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be the most trusted logistics gateway connecting West African markets to the global economy, recognized for our integrity and technological leadership.",
  },
];

export default function MissionVision() {
  return (
    <section className="py-20 md:px-16 px-8 bg-brand-blue flex flex-col sm:flex-row gap-8 text-brand-white">
      {missionVision.map((mission) => (
        <div
          key={mission.title}
          className="w-full flex flex-col gap-4 p-8 bg-brand-white/5 border-brand-white/10 border-1 rounded-xl"
        >
          <mission.icon className="text-brand-orange" size={44} />
          <h3 className="text-2xl font-bold">{mission.title}</h3>
          <p>{mission.description}</p>
        </div>
      ))}
    </section>
  );
}
