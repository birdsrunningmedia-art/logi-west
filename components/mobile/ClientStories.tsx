import React from "react";
import CommentCard from "../CommentCard";

export default function ClientStories() {
  return (
    <section className="sm:hidden flex flex-col gap-8 p-6">
      <h2 className="text-2xl text-brand-blue font-extrabold">Client Stories</h2>
      <CommentCard
        name="John Doe"
        role="Logistics Manager"
        comment="These guys handled our shipments seamlessly. Communication was top-notch."
      />
    </section>
  );
}
