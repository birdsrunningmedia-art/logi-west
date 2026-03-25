import React from "react";
import { Phone } from "lucide-react";

export default function PhoneSupport() {
  return (
    <div className="bg-brand-white p-5 flex items-start rounded-xl gap-4">
      <div className="bg-brand-ash p-2 rounded-xl">
        <Phone className="text-brand-blue" size={32} />
      </div>
      <div>
        <h3 className="font-bold text-brand-black">Phone Support</h3>
        <ul className="">
          <li>
            <a href="" className="text-sm text-brand-black/80 no-underline">
              +234 800 123 4567
            </a>
          </li>
          <li>
            <a href="" className="text-sm text-brand-black/80 no-underline">
              +234 1293 8475
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}


