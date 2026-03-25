import React from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="mt-14 relative h-[80vh] max-h-[500px] w-full flex items-center justify-center text-white overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/cover-photo.webp"
        alt="Hero background"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-brand-blue/80" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl px-6">
        <span className="inline-block mb-4 rounded-full bg-brand-orange/40 px-4 py-1 text-xs text-brand-orange">
          {`World-Class Solutions`}
        </span>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Comprehensive Logistics Services for Global Trade
        </h1>

        <p className="text-lg text-white/90 max-w-2xl mt-6">
          Streamlining your supply chain with cutting-edge technology and a
          global network of transportation experts.ed.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Button className="bg-brand-orange/90 hover:bg-orange transition-all p-6">
            Consult an Expert
          </Button>

          <Button
            variant="outline"
            className="flex items-center gap-2 px-6 py-6 text-white 
  bg-white/10 backdrop-blur-md 
  border border-white/30 
  hover:bg-white/20 hover:border-white/50 
  transition-all duration-300"
          >
            Download Brochure
          </Button>
        </div>
      </div>
    </section>
  );
}
