import React from "react";
import Image from "next/image";

export default function ContactOurTeam() {
  return (
    <section className="mt-14 relative h-[80vh] min-h-[600px] w-full flex items-center justify-center text-white overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/cover-photo.webp"
        alt="Hero background"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-brand-blue/30" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl px-6">
        <h1>Contact Our Team</h1>
        <p>
          {`We're dedicated to providing exceptional business solutions in Nigeria. Reach out to our Warri headquarters for inquiries, support, or partnership opportunities.`}
        </p>
      </div>
    </section>
  );
}
