"use client";

import { getRecentMaintenance } from "@/lib/fleet-actions/asset-code-normalizer";
import React, { useState, useEffect } from "react";

type statusEnum = "open" | "resolved";

type Maintenance = {
  id: string;
  assetId: string;
  issue: string;
  status: statusEnum;
  reportedAt: Date;
};

export default function MaintenancePipeline() {
  const [data, setData] = useState<Maintenance[]>([]);

  useEffect(() => {
    async function fetchData() {
      const result = await getRecentMaintenance();
      setData(result);
    }

    fetchData();
  }, []);

  return (
   
      <div className="bg-brand-white p-6 h-fit flex flex-col gap-4 rounded-xl">
        <h3 className="text-brand-black font-bold">Maintenance Pipeline</h3>

        {data.map((log) => (
          <div key={log.id} className="flex items-center gap-2 ">
            {/* status indicator */}
            <div
              className={`h-2 w-2 rounded-full ${
                log.status === "open" ? "bg-red-500" : "bg-green-500"
              }`}
            ></div>

            <div className="flex flex-col">
              <p className="text-brand-black font-bold">
                Schedule: {log.assetId}
              </p>
              <p className="text-brand-black/80 font-bold text-sm">
                {log.issue}
              </p>
            </div>
          </div>
        ))}
      </div>
  
  );
}
