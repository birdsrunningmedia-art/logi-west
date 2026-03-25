import React from "react";
import { Mail } from "lucide-react";

export default function EmailAddress() {
  return (
    <div className="bg-brand-white p-5 flex items-start rounded-xl gap-4">
      <div className="bg-brand-ash p-2 rounded-xl">
        <Mail className="text-brand-blue" size={32} />
      </div>
      <div>
        <h3 className="font-bold text-brand-black">Email Address</h3>
        <ul className="">
          <li>
            <a href="" className="text-sm text-brand-black/80 no-underline">
              info@logi-west.com.ng
            </a>
          </li>
          <li>
            <a href="" className="text-sm text-brand-black/80 no-underline">
              support@logi-west.com.ng
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
