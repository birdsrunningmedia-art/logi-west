import React from "react";

export default function PreferDirectConversation() {
  return (
    <section className="flex flex-col gap-2 items-center py-12 px-2 bg-brand-blue/5">
      <h2 className="text-3xl font-bold text-brand-black text-center">
        Prefer a direct conversation?
      </h2>
      <p className="text-sm text-brand-black/80 text-center">
        Our experts are available for free 15-minute consultations to discuss
        your business challenges.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 pt-2">
        <button className="bg-brand-blue text-white px-6 py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:opacity-90 transition">
          Talk to an Expert
        </button>

        <button className="border-2 border-brand-black text-brand-black px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition">
          Download Brochure
        </button>
      </div>
    </section>
  );
}
