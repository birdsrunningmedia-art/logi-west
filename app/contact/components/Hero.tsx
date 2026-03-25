import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="mt-14 relative h-[80vh] max-h-[350px] w-full flex items-center md:px-48 justify-center md:justify-start text-white overflow-hidden">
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
      <div className="relative z-10 max-w-4xl px-6">
        <h1 className="md:text-5xl text-4xl lg:text-6xl font-bold leading-tight">
          Contact Our Team
        </h1>

        <p className="md:text-lg text-white/90 max-w-2xl mt-2">
          {`We're dedicated to providing exceptional business solutions in Nigeria. Reach out to our Lagos headquarters for inquiries, support, or partnership opportunities.`}
        </p>
      </div>
    </section>
  );
}