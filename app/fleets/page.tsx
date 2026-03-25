import React from "react";
import Hero from "./components/Hero";
import StatGrid from "./components/StatGrid";
import ActiveFleetRegistry from "./components/ActiveFleetRegistry";

export default function page() {
  return (
    <main>
      <Hero />
      <StatGrid />
      <ActiveFleetRegistry />
    </main>
  );
}
