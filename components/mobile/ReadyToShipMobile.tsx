import React from "react";

export default function ReadyToShipMobile() {
  return (
    <section className="m-6 bg-brand-blue rounded-xl text-brand-white p-8 flex flex-col items-center gap-6 sm:hidden">
      <h2 className="font-black text-3xl">Ready to Ship?</h2>
      <p className="text-center text-[#CBD5E1]">Join thousand of businesses who trust us for global logistics</p>
      <button className="bg-brand-orange p-4 w-full rounded-xl">Get Your Quote Now</button>
      <p className="text-sm text-[#CBD5E1]">Support available 24/7</p>
    </section>
  );
}
