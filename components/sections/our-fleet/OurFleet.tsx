import React from "react";
import { Check } from "lucide-react";
import Image from "next/image";

export default function OurFleet() {
  return (
    <section className="sm:block hidden relative px-4 py-24 overflow-hidden leading-snug bg-brand-blue text-brand-white">
      <div className="mx-auto max-w-7xl grid lg:gap-16 gap-8 lg:grid-cols-2 items-center">
        {/* Copy */}
        <div className="flex flex-col gap-4">
          <span className="inline-block rounded-full text-xs text-brand-orange">
            OUR FLEET
          </span>

          <h2 className="text-3xl font-bold leading-tight md:text-6xl">
            Modern Equipment for Any Challenge
          </h2>

          <p className="max-w-xl text-brand-white/70">
            We maintain a state-of-the-art fleet of heavy-duty trucks, flatbeds,
            and specialised transport vehicles designed for the African terrain
          </p>

          <ul className="flex flex-col gap-4">
            <li className="flex items-center gap-2">
              <Check className="border-2 border-brand-white rounded-full" />
              <span>Over 200+ Heavy Duty Trucks</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="border-2 border-brand-white rounded-full" />
              <span>GPS Enabled Real-time Tracking</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="border-2 border-brand-white rounded-full" />
              <span>Multi-modal large Capacity</span>
            </li>
          </ul>

          <div className="flex items-center gap-4">
            <a
              href="#pricing"
              className="rounded-xl bg-brand-orange px-8 py-4 text-sm font-semibold hover:bg-brand-orange/70 transition"
            >
              View Full Fleet
            </a>
          </div>
        </div>

        {/* Image */}
        <div className="relative z-[4] flex justify-center">
          <div className="w-full max-w-6xl translate-y-8">
            <div className="rounded-2xl shadow-2xl bg-brand-white/95 backdrop-blur-sm p-4">
              <div className="relative w-full h-[320px] md:h-[400px] lg:h-[480px]">
                <Image
                  src="/images/truck-fleet.webp"
                  alt="Truck fleet"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}