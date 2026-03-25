"use client";

import Image from "next/image";

type TeamCardProps = {
  name: string;
  role: string;
  note: string;
  image: string;
};

export default function TeamCard({ name, role, note, image }: TeamCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl transition-all duration-300">
      {/* Image */}
      <div className="relative h-[320px] w-full overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-5 space-y-2">
        <h3 className="text-lg font-semibold text-brand-blue">{name}</h3>

        <p className="text-sm font-medium text-brand-orange">{role}</p>

        <p className="text-sm text-brand-blue leading-relaxed">{note}</p>
      </div>
    </div>
  );
}
