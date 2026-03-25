"use client";

import React from "react";

const milestones = [
  {
    year: "2015",
    title: "Company Founded",
    description:
      "LogiWest was established to provide specialized logistics solutions.",
  },
  {
    year: "2022",
    title: "Technology Integration",
    description:
      "Introduced real-time cargo tracking and digital logistics planning.",
  },
  {
    year: "2024",
    title: "Global Partnerships",
    description:
      "Formed strategic partnerships with international logistics providers.",
  },
];

export default function JourneyThroughTime() {
  return (
    <section className="w-full py-20 bg-gray-50 hidden lg:block">
      <div className="max-w-6xl mx-auto px-6">

        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold">Our Journey Through Time</h2>
          <p className="text-gray-600 mt-2">
            Key milestones that shaped our growth.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Horizontal Line */}
          <div className="absolute top-8 left-0 w-full h-[2px] -translate-y-5 bg-gray-300"></div>

          <div className="flex overflow-x-auto gap-12 pb-6">

            {milestones.map((item, index) => (
              <div
                key={index}
                className="relative min-w-[220px] text-center"
              >
                {/* Dot */}
                <div className="w-6 h-6 mx-auto bg-blue-600 rounded-full relative z-10"></div>

                {/* Year */}
                <div className="mt-4 text-lg font-bold text-blue-600">
                  {item.year}
                </div>

                {/* Content */}
                <div className="mt-2">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {item.description}
                  </p>
                </div>

              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}