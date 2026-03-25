"use client";
import React, { useEffect, useState } from "react";
import LogisticTech from "./LogisticTech";
import { Map } from "lucide-react";

type assetStatus = "active" | "maintenance";
type typeEnum = "truck" | "barge";

type asset = {
  id: string;
  assetCode: string;
  type: typeEnum;
  capacity: number;
  status: assetStatus;
};

export default function ActiveFleetRegistry() {
  const [data, setData] = useState<asset[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("api/asset-table")
      .then((res) => res.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, []);
  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8 gap-4 sm:p-6 p-1 md:py-20 py-10">
      <div className="lg:col-span-2 flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            {/* Header section */}
            <h3 className="text-2xl font-bold text-brand-black">
              Active Fleet Registry
            </h3>
            <a href="#" className="text-brand-black">
              Download Report
            </a>
          </div>

          <table className="w-full border-collapse rounded-xl overflow-hidden border border-brand-ash">
            <thead className="bg-brand-black/40">
              <tr>
                <th className="text-left p-4 text-xs font-semibold text-brand-white uppercase tracking-wide">
                  Asset ID
                </th>
                <th className="text-left p-4 text-xs font-semibold text-brand-white uppercase tracking-wide">
                  Type
                </th>
                <th className="text-left p-4 text-xs font-semibold text-brand-white uppercase tracking-wide">
                  Capacity
                </th>
                <th className="text-left p-4 text-xs font-semibold text-brand-white uppercase tracking-wide">
                  Status
                </th>
              </tr>
            </thead>

            <tbody className="bg-brand-white divide-y divide-brand-ash">
              {[...data].map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-brand-ash/40 transition-colors"
                >
                  <td className="p-4 text-sm text-brand-black font-medium">
                    {row.assetCode}
                  </td>

                  <td className="p-4 text-sm text-brand-black capitalize">
                    {row.type}
                  </td>

                  <td className="p-4 text-sm text-brand-black">
                    {row.capacity}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-md text-xs font-semibold ${
                        row.status === "active"
                          ? "bg-brand-orange/10 text-brand-orange"
                          : "bg-red-100 text-red-500"
                      }`}
                    >
                      {row.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* view live map */}
        <div className="bg-brand-white rounded-xl">
          <div className="flex flex-col md:flex-row md:justify-between gap-4 md:items-center p-4">
            <div className="flex flex-col gap-1">
              <h2 className="text-brand-black font-bold">
                Service Coverage Map
              </h2>
              <p className="text-sm text-brand-black/80">
                Nigeria & West African Hubs
              </p>
            </div>
            <div className="flex gap-4 items-center">
              <div className="flex items-center gap-1">
                <div className="min-h-3 min-w-3 bg-green-600 rounded-full"></div>
                <p className="text-green-600 font-bold text-sm">PRIMARY HUBS</p>
              </div>
              <div className="flex items-center gap-1">
                <div className="min-h-3 min-w-3 bg-brand-black rounded-full"></div>
                <p className="text-sm text-brand-black font-bold">BARGE ROUTES</p>
              </div>
            </div>
          </div>

          <div className="relative w-full h-96 sm:h-[550px] rounded-xl">
            {/* Background map */}
            <div className="absolute inset-0 z-0">
              <img
                className="w-auto md:w-full h-full rounded-xl"
                src="/images/west-africa.webp"
              />
            </div>
            {/* card on top of the map */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-56  z-50 bg-brand-white rounded-xl p-6 bg-opacity-80 flex-col  flex gap-2">
              <h3 className="flex flex-col gap-3 items-center">
                <Map className="text-brand-blue" size={32} />
                <span className="text-brand-black font-bold">
                  Our Regional Hubs
                </span>
              </h3>
              <p className="text-sm text-brand-black text-center">Click to expand GPS tracking layer</p>
            </div>
          </div>
        </div>
      </div>

      {/* some stats card */}
      <LogisticTech />
    </section>
  );
}
