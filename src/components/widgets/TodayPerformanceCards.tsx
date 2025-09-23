"use client";
import { useState } from "react";

const todaysPerformance = [
  { label: "Deposits", value: "$0" },
  { label: "Withdrawals", value: "$0" },
  { label: "Transactions", value: "0" },
  { label: "Net Flow", value: "$0" },
];

export default function TodayPerformanceCards() {
  const [filter, setFilter] = useState("day");

  return (
    <div className="space-y-6">
      {/* Today's Performance */}
      <div className="bg-white w-full rounded-xl shadow-md p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold">Performance</h3>

          {/* Filter Dropdown */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="day">Day</option>
            <option value="month">Month</option>
            <option value="year">Year</option>
          </select>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {todaysPerformance.map((item) => (
            <div
              key={item.label}
              className="w-full bg-gradient-to-tr from-blue-200 via-indigo-100 to-white rounded-lg p-3 text-center shadow-sm transition-transform duration-300 ease-in-out hover:scale-105"
            >
              <h4 className="text-gray-500 font-medium text-sm">
                {item.label}
              </h4>
              <div className="text-xl font-bold mt-1">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
