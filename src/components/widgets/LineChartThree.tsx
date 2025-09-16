"use client";

import { useState, useRef, useEffect } from "react";
import { RefreshCw, ChevronDown } from "lucide-react";
import {
  CartesianGrid,
  LabelList,
  Line,
  LineChart,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export const description = "A line chart with three lines";

const chartData = [
  { month: "January", Deposit: 186, Withdrawal: 80, Transfer: 120 },
  { month: "February", Deposit: 305, Withdrawal: 200, Transfer: 160 },
  { month: "March", Deposit: 237, Withdrawal: 120, Transfer: 140 },
  { month: "April", Deposit: 73, Withdrawal: 190, Transfer: 90 },
  { month: "May", Deposit: 209, Withdrawal: 130, Transfer: 150 },
  { month: "June", Deposit: 214, Withdrawal: 140, Transfer: 170 },
];

const filterOptions = ["All", "Add", "Financial", "Line", "Area", "Mixed"];
const timeOptions = [
  "7 Days",
  "14 Days",
  "30 Days",
  "90 Days",
  "6 Months",
  "1 Year",
];

export default function LineChartThree() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [selectedTime, setSelectedTime] = useState("7 Days");
  const [refreshKey, setRefreshKey] = useState(0);
  const [openDropdown, setOpenDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleRefresh = () => setRefreshKey((prev) => prev + 1);

  // Close dropdown on clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpenDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-white shadow-md rounded-2xl p-6 w-full max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">Daily Performance Overview</h2>
          <p className="text-sm text-indigo-600 font-medium">
            Last {selectedTime} activity overview
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        {filterOptions.map((filter) => (
          <button
            key={filter}
            onClick={() => setSelectedFilter(filter)}
            className={`px-3 py-1 rounded-full text-sm font-medium transition ${
              selectedFilter === filter
                ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {filter}
          </button>
        ))}

        {/* Refresh Button */}
        <button
          onClick={handleRefresh}
          className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition"
        >
          <RefreshCw size={16} />
        </button>

        {/* Time Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setOpenDropdown((prev) => !prev)}
            className="inline-flex justify-between items-center px-3 py-1 rounded-full bg-gray-100 text-sm font-medium text-gray-700 hover:bg-gray-200 transition w-28"
          >
            {selectedTime} <ChevronDown size={16} />
          </button>

          {openDropdown && (
            <div className="absolute mt-2 w-28 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50">
              {timeOptions.map((time) => (
                <div
                  key={time}
                  onClick={() => {
                    setSelectedTime(time);
                    setOpenDropdown(false);
                  }}
                  className="block px-3 py-1 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                >
                  {time}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Chart */}
      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%" key={refreshKey}>
          <LineChart
            data={chartData}
            margin={{ top: 20, left: 0, right: 20, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis />
            <Tooltip />
            <Legend verticalAlign="bottom" height={36} />
            <Line
              dataKey="Deposit"
              name="Deposit"
              stroke="#1c23ed"
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            >
              <LabelList position="top" fontSize={12} />
            </Line>
            <Line
              dataKey="Withdrawal"
              name="Withdrawal"
              stroke="#ed1c7a"
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            >
              <LabelList position="top" fontSize={12} />
            </Line>
            <Line
              dataKey="Transfer"
              name="Transfer"
              stroke="#218524"
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            >
              <LabelList position="top" fontSize={12} />
            </Line>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
