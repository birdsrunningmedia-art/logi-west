import React from "react";
import Hero from "./components/Hero";
import OurStory from "./components/OurStory";
import JourneyThroughTime from "./components/JourneyThroughTime";
import MissionVision from "./components/MissionVision";
import OperationCoverage from "./components/OperationCoverage";
import MenBehindLogiWest from "./components/MenBehindLogiWest";
import Accreditation from "./components/Accreditation";

export default function page() {
  return (
    <main>
      <Hero />
      <OurStory />
      <MissionVision />
      <JourneyThroughTime />
      <OperationCoverage />
      <MenBehindLogiWest />
      <Accreditation />
    </main>
  );
}
