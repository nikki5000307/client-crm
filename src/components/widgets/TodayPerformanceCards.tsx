"use client";
import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

const todaysPerformance = [
  { label: "Deposits", value: "$0" },
  { label: "Withdrawals", value: "$0" },
  { label: "Transactions", value: "0" },
  { label: "Net Flow", value: "$0" },
];

export default function TodayPerformanceCards() {
  const [filter, setFilter] = useState("Set Time"); // default filter text
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Function to get gradient class based on label
  const getGradientClass = (label: string) => {
    switch (label.toLowerCase()) {
      case "deposits":
        return "bg-gradient-to-tr from-emerald-300 via-emerald-200 to-emerald-100";
      case "withdrawals":
        return "bg-gradient-to-tr from-orange-300 via-orange-200 to-orange-100";
      case "transactions":
        return "bg-gradient-to-tr from-blue-300 via-blue-200 to-blue-100";
      case "net flow":
        return "bg-gradient-to-tr from-purple-300 via-purple-200 to-purple-100";
      default:
        return "bg-gradient-to-tr from-gray-300 via-gray-200 to-white";
    }
  };

  const options = [
    { value: "Today", label: "Today" },
    { value: "7 Days", label: "7 Days" },
    { value: "14 Days", label: "14 Days" },
    { value: "30 Days", label: "30 Days" },
    { value: "60 Days", label: "60 Days" },
    { value: "90 Days", label: "90 Days" },
  ];

  return (
    <div className="space-y-6">
      {/* Today's Performance */}
      <div className="bg-white w-full rounded-xl shadow-md p-4">
        <div className="flex items-center justify-between mb-3 relative">
          <h3 className="text-lg font-semibold">Todays Performance</h3>

          {/* Modern Custom Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center justify-between w-[130px] px-3 py-1.5 bg-white 
                         border border-blue-400 rounded-lg shadow-sm text-sm font-medium text-gray-700 
                         hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-300"
            >
              {options.find((opt) => opt.value === filter)?.label || filter}
              <ChevronDown
                className={`ml-2 h-4 w-4 transition-transform ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>

            {open && (
              <div className="absolute font-semibold right-0 mt-2 w-[150px] rounded-lg border border-gray-100 bg-white shadow-lg z-10">
                {options.map((opt) => (
                  <div
                    key={opt.value}
                    onClick={() => {
                      setFilter(opt.value);
                      setOpen(false);
                    }}
                    className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 ${
                      filter === opt.value ? "bg-blue-50 text-blue-500" : ""
                    }`}
                  >
                    {opt.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Horizontal Cards with Individual Gradients */}
        <div className="grid grid-cols-4 gap-4">
          {todaysPerformance.map((item) => (
            <div
              key={item.label}
              className={`w-full ${getGradientClass(
                item.label
              )} rounded-lg p-3 text-center shadow-sm transition-transform duration-300 ease-in-out hover:scale-105`}
            >
              <h4 className="text-gray-700 font-medium text-sm">
                {item.label}
              </h4>
              <div className="text-xl font-bold mt-1 text-gray-900">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
