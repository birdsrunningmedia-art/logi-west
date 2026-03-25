import React from "react";

export default function ReadyToOptimize() {
  return (
    <section className="md:py-20 py-10 flex h-fit justify-center items-center px-10">
      <div className="flex flex-col gap-6 py-16 items-center">
        <h2 className="text-brand-black text-3xl font-bold max-w-3xl text-center">{`Ready to optimize your sector's supply chain?`}</h2>
        <p className="text-[#475569] max-w-2xl text-center">
          Connect with our industry-specific experts to design a logistics
          strategy that powers you growth and reduces operational risk.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <button className="bg-brand-blue text-white px-6 py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:opacity-90 transition">
            Talk to an Expert
          </button>

          <button className="bg-brand-white text-brand-blue px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition">
            Download Case Studies
          </button>
        </div>
      </div>
    </section>
  );
}
