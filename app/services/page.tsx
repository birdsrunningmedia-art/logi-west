import React from "react";
import Hero from "./components/Hero";
import OurSpecializedCapabilities from "./components/OurSpecializedCapabilities";
import StatsGrid from "./components/StatsGrid";
import ReadyToOptimize from "./components/ReadyToOptimize";

export default function page() {
  return (
    <main>
      <Hero />
      <OurSpecializedCapabilities />
      <StatsGrid />
      <ReadyToOptimize />
    </main>
  );
}
