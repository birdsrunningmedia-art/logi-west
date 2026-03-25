import React from "react";
import { Globe } from "lucide-react";

export default function Hero() {
  return (
    <section className="mt-14 relative overflow-hidden bg-brand-white md:py-16 sm:py-28 py-8">
      {/* background blur accents */}
      <div className="absolute -top-32 -left-32 h-72 w-72 bg-brand-ash/20 blur-[120px] rounded-full" />
      <div className="absolute -bottom-32 -right-32 h-72 w-72 bg-brand-ash/10 blur-[120px] rounded-full" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 grid grid-cols-1 md:grid-cols-2 md:gap-16 gap-8 items-center">
        {/* TEXT SIDE */}
        <div className="flex flex-col md:gap-6 gap-3 md:max-w-xl w-full">
          {/* badge */}
          <span className="flex items-center gap-2 rounded-full bg-brand-ash/40 px-4 py-2 text-sm font-medium text-brand w-full">
            <Globe size={16} />
            Global Logistics Network
          </span>

          {/* headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-brand-black">
            Specialized Logistics for{" "}
            <span className="text-brand-black">Every Sector</span>
          </h1>

          {/* description */}
          <p className="text-lg text-gray-600 leading-relaxed">
            We provide tailored supply chain solutions designed to meet the
            unique challenges of your industry. From heavy-lift energy equipment
            to fast-moving retail goods.
          </p>

          {/* CTAs */}
          {/* <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button className="bg-brand-orange text-white px-6 py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:opacity-90 transition">
              Get a Quote
              <ArrowRight size={18} />
            </button>

            <button className="border border-gray-300 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition">
              Explore Services
            </button>
          </div> */}

          {/* stats */}
          {/* <div className="flex gap-8 pt-6">
            <div>
              <p className="text-2xl font-bold text-brand-black">120+</p>
              <span className="text-sm text-gray-500">Global Partners</span>
            </div>

            <div>
              <p className="text-2xl font-bold text-brand-black">35+</p>
              <span className="text-sm text-gray-500">Countries Served</span>
            </div>

            <div>
              <p className="text-2xl font-bold text-brand-black">10k+</p>
              <span className="text-sm text-gray-500">Shipments</span>
            </div>
          </div> */}
        </div>

        {/* IMAGE SIDE */}
        <div className="relative flex justify-center lg:justify-end pb-4">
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
