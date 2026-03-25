import React from "react";
import Hero from "./components/Hero";
import Main from "./components/Main";
import PreferDirectConversation from "./components/PreferDirectConversation";

export default function page() {
  return (
    <main className="min-h-screen bg-brand-ash mt-16">
      <Hero />
      <Main />
      <PreferDirectConversation />
    </main>
  );
}
