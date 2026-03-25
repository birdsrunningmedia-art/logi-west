import React from "react";
import OfficeLocation from "./OfficeLocation";
import QuickQuoteRequest from "./QuickQuote";

export default function Main() {
  return (
    <section className=" grid md:grid-cols-2 grid-cols-1 py-12 sm:px-10 px-5 gap-10">
      <OfficeLocation />
      <div>
        <QuickQuoteRequest />
      </div>
    </section>
  );
}
