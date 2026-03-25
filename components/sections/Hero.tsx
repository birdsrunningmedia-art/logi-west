"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Truck } from "lucide-react";

export default function Hero() {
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
        <span className="inline-block mb-4 rounded-full bg-brand-orange/40 px-4 py-1 text-xs text-brand-orange">
          {` Nigerian's logistic leader`}
        </span>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Connecting Africa <br />
          through <br />
          <span className="text-brand-orange">seamless</span> <br />
          logistics
        </h1>

        <p className="text-lg text-white/90 max-w-2xl mt-6">
          Generate high-quality images, design assets, and creative visuals in
          seconds. No complex tools required.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Button className="bg-orange-500 hover:bg-orange-600 p-6">
            Get a quote
          </Button>

          <Button
            variant="outline"
            className="flex items-center gap-2 px-6 py-6 text-white 
  bg-white/10 backdrop-blur-md 
  border border-white/30 
  hover:bg-white/20 hover:border-white/50 
  transition-all duration-300"
          >
            <Truck className="w-5 h-5" />
            Track Shipment
          </Button>
        </div>
      </div>
    </section>
  );
}
