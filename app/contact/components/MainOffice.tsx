import React from "react";
import { MapPin } from "lucide-react";

export default function MainOffice() {
  return (
    <div className="bg-brand-white p-5 flex items-start rounded-xl gap-4">
      <div className="bg-brand-ash p-2 rounded-xl">
        <MapPin className="text-brand-blue" size={32} />
      </div>
      <div>
        <h3 className="font-bold text-brand-black">Main Office</h3>
        <ul className="">
          <li>
            <a href="" className="text-sm text-brand-black/80 no-underline">
              1st Marine Gate, Warri, 332104, Delta, Nigeria
            </a>
          </li>
          <li>
            <a href="" className="text-sm text-brand-black/80 no-underline">
              GRA Road1, Effurun GRA, Warri 330102, Delta, Nigeria
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
