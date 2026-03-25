import React from "react";
import { Timer, ShieldCheck, GlobeIcon } from "lucide-react";

export default function WhyChooseMobile() {
  return (
    <section className="bg-brand-blue text-brand-white py-12 flex flex-col items-center gap-8 p-4 sm:hidden">
      <h2 className="font-extrabold text-2xl">Why Choose Us</h2>
      {/* time tracking */}
      <div className="flex w-full items-center gap-4">
        <div className="bg-brand-orange min-w-11 min-h-11 flex items-center justify-center rounded-xl">
          <Timer className=" min-w-7 min-h-7" />
        </div>

        <div>
          <h3 className="font-bold text-lg">Real-time Tracking</h3>
          <p className="text-sm text-brand-white/90">
            Monitor your cargo 24/7 with our precision GPS tracking systems.
          </p>
        </div>
      </div>
      {/* secure and insured */}
      <div className="flex w-full items-center gap-4">
        <div className="bg-brand-orange min-w-11 min-h-11 flex items-center justify-center rounded-xl">
          <ShieldCheck className=" min-w-7 min-h-7" />
        </div>

        <div>
          <h3 className="font-bold text-lg">Secure & Insured</h3>
          <p className="text-sm text-brand-white/90">
            Full liability coverage and state-of-the-art security for every
            parcel
          </p>
        </div>
      </div>
      {/* Global Network */}
      <div className="flex w-full items-center gap-4">
        <div className="bg-brand-orange min-w-11 min-h-11 flex items-center justify-center rounded-xl">
          <GlobeIcon className=" min-w-7 min-h-7" />
        </div>

        <div>
          <h3 className="font-bold text-lg">Global Network</h3>
          <p className="text-sm text-brand-white">
            Our reach extends to over 190 countries with local expert agents.
          </p>
        </div>
      </div>
    </section>
  );
}
