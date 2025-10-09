"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import KpiCard from "./KpiCard";

type Account = {
  id: string;
  mt5Account: string;
  name: string;
};

type Props = {
  accounts: Account[];
};

export default function KpiCardsSection({ accounts }: Props) {
  const [selectedAccount, setSelectedAccount] = useState("all");
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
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
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="rounded-xl p-4 bg-gray-100 shadow-md flex flex-col gap-4">
      {/* Header + Filter */}
      <div className="flex rounded-2xl justify-between items-center mb-2">
        <h3 className="text-xl text-blue-700 font-semibold">KPI Overview</h3>

        {/* Modern Custom Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center justify-between w-[200px] px-3 py-1.5 bg-white 
                       border border-blue-400 rounded-lg shadow-sm text-sm font-medium text-gray-700 
                       hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            {selectedAccount === "all"
              ? "🌐 All Accounts"
              : accounts.find((acc) => acc.mt5Account === selectedAccount)
                  ?.name || "Select Account"}
            <ChevronDown
              className={`ml-2 h-4 w-4 transition-transform ${
                open ? "rotate-180" : ""
              }`}
            />
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-[220px] rounded-lg border border-gray-100 bg-white shadow-lg z-10">
              <div
                onClick={() => {
                  setSelectedAccount("all");
                  setOpen(false);
                }}
                className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 ${
                  selectedAccount === "all" ? "font-semibold text-blue-600" : ""
                }`}
              >
                🌐 All Accounts
              </div>

              {accounts.map((acc) => (
                <div
                  key={acc.id}
                  onClick={() => {
                    setSelectedAccount(acc.mt5Account);
                    setOpen(false);
                  }}
                  className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 ${
                    selectedAccount === acc.mt5Account
                      ? "font-semibold text-blue-600"
                      : ""
                  }`}
                >
                  {acc.name} ({acc.mt5Account})
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4">
        <KpiCard
          label="Total Balance"
          value="$128.4k"
          delta="↑ 8.1% from last month"
        />
        <KpiCard label="Total Deposits" value="1,245" delta="↑ 2.4%" />
        <KpiCard label="Total Withdrawals" value="86" delta="↓ 1.2%" />
        <KpiCard label="MT5 Accounts" value="27" />
      </div>
    </div>
  );
}
