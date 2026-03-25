import React from "react";

export default function OurStory() {
  return (
    <section className="relative overflow-hidden bg-brand-white py-16 sm:py-28">
      {/* background blur accents */}
      <div className="absolute -top-32 -left-32 h-72 w-72 bg-brand-ash/20 blur-[120px] rounded-full" />
      <div className="absolute -bottom-32 -right-32 h-72 w-72 bg-brand-ash/10 blur-[120px] rounded-full" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* TEXT SIDE */}
        <div className="flex flex-col gap-6 md:max-w-xl w-full">
          {/* badge */}
          <span className="flex items-center gap-2 rounded-full bg-brand-ash/40 px-4 py-2 text-sm font-medium text-brand-lightBlue w-fit">
            Our Story
          </span>

          {/* headline */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-brand-blue">
            A Legacy of Excellence Since 2005
          </h2>

          {/* story */}
          <p className="text-lg text-brand-blue/80 leading-relaxed">
            {`Founded in the heart of Lagos, LogiWest began with a simple
mission: to bridge the gap between Nigerian businesses and the
global market. What started with one truck and a handful of
dedicated staff has evolved into one of West Africa's most robust
logistics frameworks.`}
          </p>
          <p className="text-lg text-brand-blue/80 leading-relaxed">
            {`We've navigated the complexities of regional trade, invested in state-
of-the-art technology, and built a fleet that connects the busiest ports
to the furthest inland destinations. Today, we are more than a
transportation company; we are a strategic partner in Africa's growth.`}
          </p>
        </div>

        {/* IMAGE SIDE */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="w-full max-w-xl translate-y-6 lg:translate-y-10">
            {/* card wrapper */}
            <div className="rounded-3xl shadow-2xl bg-brand-white/95 backdrop-blur-sm p-4 border border-gray-100">
              <img
                src="/images/truck-fleet.webp"
                alt="Logistics Fleet"
                className="rounded-2xl object-cover w-full h-[320px] sm:h-[420px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
