import React from "react";
import { Phone } from "lucide-react";

export default function CallLogiWest() {
  return (
    <a
      href="tel:+2348012345678"
      className="flex items-center gap-2 bg-[#F4683D] text-white px-4 py-3 rounded-md"
    >
      <Phone size={18} />
      Call Us
    </a>
  );
}
