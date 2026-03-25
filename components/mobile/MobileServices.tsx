"use client";

import Image from "next/image";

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

export default function MobileServices() {
  return (
    <section className="py-10 overflow-hidden text-brand-black lg:hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-blue">
            Our Services
          </h2>
          <div className="mt-2 h-[2px] w-16 bg-brand-orange" />
        </div>

        {/* Frame */}
        <div className="relative rounded-2xl p-[1px]">
          {/* Carousel */}
          <div className="flex gap-4 overflow-x-auto scroll-smooth rounded-2xl p-4 backdrop-blur-xl no-scrollbar">
            {learMoreCardData.map((data) => (
              <div
                key={data.id}
                className="min-w-[85%] sm:min-w-[320px] flex flex-col gap-2 bg-brand-white border border-brand-blue/10 rounded-xl shadow-sm overflow-hidden"
              >
                {/* Image */}
                <div className="relative w-full h-[160px] sm:h-[180px]">
                  <Image
                    src={data.image}
                    alt={data.title}
                    fill
                    sizes="85vw"
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col gap-4">
                  <h3 className="text-lg font-black text-brand-black">
                    {data.title}
                  </h3>

                  <p className="text-sm text-brand-blue/80 line-clamp-3">
                    {data.description}
                  </p>

                  <a
                    href={data.link}
                    className="text-sm font-medium text-brand-orange hover:underline"
                  >
                    Learn More →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}