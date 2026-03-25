import React from "react";

export default function ReadyToOptimize() {
  return (
    <section className="md:py-20 py-10 md:px-12 px-6 bg-brand-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 w-full items-center justify-between bg-brand-blue py-12 md:px-12 px-6 rounded-xl gap-4">
        <div className="flex flex-col gap-4 items-center md:items-start">
          <h3 className="text-lg font-bold text-brand-white">Ready to optimize your logistics?</h3>
          <p className="text-sm text-brand-white/90 text-center">
            Get in touch with team for a custom quote tailored to your business
            needs and shipping
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 pt-2 items-center justify-center lg:justify-end">
          <button className="bg-brand-orange text-white px-6 py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:opacity-90 transition w-full">
            Get your quote now
          </button>

          <button className="border border-gray-300 px-6 py-3 rounded-xl w-full font-medium hover:backdrop-blur-lg transition backdrop-blur-sm text-white ">
            Contact Sales
          </button>
        </div>
      </div>
    </section>
  );
}
