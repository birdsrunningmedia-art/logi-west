import OurFleet from "@/components/sections/our-fleet/OurFleet";
import Hero from "@/components/sections/Hero";
import StatsGrid from "@/components/StatisticsGrid";
import WhatWeDo from "@/components/sections/what-we-do/WhatWeDo";
import React from "react";
import IndustryServed from "@/components/IndustryServed";
import Why from "@/components/Why";
import MobileServices from "@/components/mobile/MobileServices";
import ClientStories from "@/components/mobile/ClientStories";
import IndustriesWeServeMobile from "@/components/mobile/IndustriesWeServeMobile";
import MobileStatCard from "@/components/mobile/MobileStatCard";
import WhyChooseMobile from "@/components/mobile/WhyChooseMobile";
import OurFleetMobile from "@/components/mobile/OurFleetMobile";
import ReadyToShipMobile from "@/components/mobile/ReadyToShipMobile";

export default function Page() {
  return (
    <>
      <main>
        <Hero />
        <StatsGrid />
        <MobileStatCard />
        <WhatWeDo />
        <MobileServices />
        <WhyChooseMobile />
        <OurFleetMobile />

        <IndustriesWeServeMobile />
        <ClientStories />
        <OurFleet />
        <IndustryServed />

        <Why />

        <ReadyToShipMobile />
      </main>
    </>
  );
}
