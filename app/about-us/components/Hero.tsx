import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="mt-14 py-24 relative max-h-[80vh] h-fit w-full flex items-center justify-center text-white overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/cover-photo.webp"
        alt="Hero background"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-brand-blue/70" />

      {/* Content */}
      <div className="relative z-10 max-w-3xl flex flex-col items-center justify-center gap-3 md:gap-8 p-6">
        <h1 className="lg:text-6xl text-4xl font-bold  w-full">
          Pioneering Logistics in{" "}
          <span className="text-brand-orange"> West Africa</span>
        </h1>
        <p className=" w-full">
          {`From a single truck in Warri to a continental network, our journey is defined by reliablity and innovation.`}
        </p>
      </div>
    </section>
  );
}
