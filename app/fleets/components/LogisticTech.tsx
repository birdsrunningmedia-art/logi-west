import React from "react";
import { BarChart, TargetIcon } from "lucide-react";
import ProgressBar from "./Progress";
import MaintenancePipeline from "./MaintenancePipeline";

export default function LogisticTech() {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-brand-black font-black text-xl">Logistics Tech</h2>
      {/* AI Route Optimization */}

      <div className="lg:flex flex-col gap-6 grid grid-cols-1 sm:grid-cols-2">
<div className="bg-brand-white flex flex-col gap-6 p-8 rounded-xl">
        {/* icon and heading */}
        <div className="flex gap-3 items-center">
          <div className="p-2 bg-brand-ash rounded-xl w-fit">
            <BarChart className="text-brand-black h-6 w-6" />
          </div>

          <h3 className="text-brand-black font-bold">AI Route Optimization</h3>
        </div>

        <p
          className="text-sm text-brand-black/80"
        >
          Our proprietary AI engine analyzes traffic, port congestion, and
          weather to re-route assets in real-time, reducing fuel consumption by
          15%
        </p>
        {/* loader bar */}
        <ProgressBar percent={82} />
        <div className="text-sm flex justify-between">
          <p className="text-brand-black">EFFICIENCY GAIN</p>
          <p className="text-brand-black font-bold">+22% GAIN</p>
        </div>
      </div>
      {/* Real Time GPS Tracker */}
      <div className="bg-brand-white flex flex-col gap-6 p-8 rounded-xl">
        <div className="flex gap-3 items-center">
          <div className="p-2 bg-brand-ash rounded-xl w-fit">
            <TargetIcon className="text-brand-black h-6 w-6" />
          </div>

          <h3 className="text-brand-black font-bold">Real Time GPS Tracker</h3>
        </div>
        <p className="text-sm text-brand-black/80">
          100% of our fleet is equipped with satellite GPS an fuel monitoring
          sensors for end-to-end visibility.
        </p>
        <div className="flex gap-4">
          <div className="w-full bg-[#F8FAFC] flex flex-col gap-2 p-4 rounded-xl  items-center">
            <h4 className="text-xs text-[#94A3B8]">LATENCY</h4>
            <p className="text-lg font-bold">0.8s</p>
          </div>
          <div className="w-full bg-[#F8FAFC] flex flex-col items-center gap-2 p-4 rounded-xl">
            <h4 className="text-xs text-[#94A3B8]">UPTIME</h4>
            <p className="text-lg font-bold">99.0%</p>
          </div>
        </div>
      </div>

      {/* Automated Dispatch */}
      <div>
<div className="bg-brand-blue rounded-xl flex flex-col gap-6 p-8">
        <h3 className="text-lg font-bold text-brand-white">
          Automated Dispatch
        </h3>
        <p className="text-brand-white/80">
          Our system automatically assigns the closest available asset to new
          load requests based on capacity and licensing.
        </p>
        <button className="w-full bg-brand-white rounded-xl font-bold text-brand-blue p-2">
          Configure System
        </button>
      </div>
      </div>
      

      <MaintenancePipeline />
      </div>

      
    </div>
  );
}
