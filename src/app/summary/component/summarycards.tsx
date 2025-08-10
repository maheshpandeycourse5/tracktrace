"use client";

import { Clock, Truck, CheckCircle2, AlertTriangle } from "lucide-react";

// It's good practice to create a small component for repeated structures.
const SummaryItem = ({ icon: Icon, label, value }: any) => (
  <div className="flex flex-col  gap-y-2">
    <div className="flex items-center gap-x-2 text-sm text-gray-700">
      <span className="text-lg">{label}</span>
      <Icon className="w-4 h-4 text-yellow-600" />
    </div>
    <span className="text-2xl font-bold text-[#D3A238]">{value}</span>
  </div>
);

export default function SummaryDashboard() {
  return (
    <div className=" w-full">
      <h2 className="text-xl font-semibold text-center text-gray-800 mb-4">
        Summary for Tue, 5th Aug 2025
      </h2>
      <div className="flex flex-col md:flex-row gap-8  w-full justify-between">
        {/* Card 1: Trips */}
        <div
          className="flex flex-1 justify-around p-5 bg-secondary rounded-lg shadow-sm gradient-border-left"
          style={{ position: "relative", overflow: "hidden" }}
        >
          <SummaryItem label="Trips Scheduled" value="876" icon={Clock} />
          <SummaryItem label="Trips Accepted" value="57%" icon={Truck} />
          <SummaryItem label="Plates Assigned" value="45%" icon={Truck} />
        </div>

        {/* Card 2: Alerts */}
        <div
          className="flex flex-1 justify-around p-5 bg-secondary rounded-lg shadow-sm gradient-border-left"
          style={{ position: "relative", overflow: "hidden" }}
        >
          <SummaryItem label="Alerts Created" value="73" icon={AlertTriangle} />
          <SummaryItem
            label="Unresolved Alerts"
            value="30"
            icon={AlertTriangle}
          />
          <SummaryItem label="Resolved Alerts" value="43" icon={CheckCircle2} />
        </div>
      </div>
    </div>
  );
}
