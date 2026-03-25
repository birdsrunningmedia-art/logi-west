import React from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Plus } from "lucide-react";

export default function Hero() {
  return (
    <section className="mt-14 relative h-[80vh] max-h-[600px] w-full flex items-center justify-center text-white overflow-hidden">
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
          {`OPERATIONAL STATUS: OPTIMAL`}
        </span>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          West African Supply Chain Command Center
        </h1>

        <p className="text-lg text-white/90 max-w-2xl mt-6">
          Managing multi-modal logistics across Nigeria, Ghana, and Ivory Coast
          with real-time AI optimization and growing fleet of 450+ high-capacity
          assets
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Button className="bg-orange-500 hover:bg-orange-600 p-6">
            <Plus />
            Dispatch Asset
          </Button>

          <Button
            variant="outline"
            className="flex items-center gap-2 px-6 py-6 text-white 
    bg-white/10 backdrop-blur-md 
    border border-white/30 
    hover:bg-white/20 hover:border-white/50 
    transition-all duration-300"
          >
            View Live Map
          </Button>
        </div>
      </div>
    </section>
  );
}
