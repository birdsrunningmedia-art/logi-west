import React from "react";
import Hero from "./components/Hero";
import SectorsWeServe from "./components/SectorsWeServe";
import WhyIndustriesChoose from "./components/WhyIndustriesChoose";
import ReadyToOptimize from "./components/ReadyToOptimize";

export default function page() {
  return (
    <main className="bg-brand-ash">
      <Hero />
      <SectorsWeServe />
      <WhyIndustriesChoose />
      <ReadyToOptimize />
    </main>
  );
}
