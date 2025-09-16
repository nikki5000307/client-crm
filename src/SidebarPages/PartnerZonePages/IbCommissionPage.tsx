"use client";

import { useState } from "react";
import {
  Users,
  BarChart2,
  CreditCard,
  DollarSign,
  FileText,
  File,
} from "lucide-react";

export default function IBCommissionPage() {
  const [ibData, setIbData] = useState<any[]>([]); // Empty data for now

  return (
    <>
      <div className="bg-blue-50">
        <h1 className="text-2xl bg-blue-50 text-blue-700 text-center font-bold">
          Commission Trades
        </h1>
        <p className="text-gray-600 text-center text-sm">
          Track your commission earnings from referred client trades
        </p>
      </div>

      <div className="flex h-screen bg-gray-50 relative overflow-hidden">
        {/* Background decoration */}

        {/* Left Cards */}
        <div className="flex flex-col gap-4 p-6  w-80">
          <CommissionCard
            icon={<DollarSign className="h-5 w-5 text-white" />}
            title="Total Commission"
            value="$0.00"
            subtitle="From 0 trades"
            color="bg-gradient-to-l from-blue-700 to-violet-400 "
          />
          <CommissionCard
            icon={<BarChart2 className="h-5 w-5 text-white" />}
            title="Total Volume"
            value="0.0000"
            subtitle="Total lots traded"
            color="bg-gradient-to-l from-blue-700 to-violet-400"
          />
          <CommissionCard
            icon={<Users className="h-5 w-5 text-white" />}
            title="Active Partners"
            value="0"
            subtitle="Total IB partners"
            color="bg-gradient-to-l from-blue-700 to-violet-400"
          />
          <CommissionCard
            icon={<CreditCard className="h-5 w-5 text-white" />}
            title="30-Day Summary"
            value="$0.0000"
            subtitle="Avg: $0.0000/trade"
            color="bg-gradient-to-l from-blue-700 to-violet-400"
          />
        </div>

        {/* Right Table */}

        {/* Table */}
        <div className="bg-white w-full mt-5 rounded-lg shadow-sm  overflow-hidden">
          <div className="flex justify-end px-3 py-3 gap-3">
            <p className="text-gray-600 text-start px-1 py-1 text-sm">
              Last sync: 1:05:27 pm
            </p>
            <button className="px-4 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800 transition text-sm flex items-center gap-1">
              <FileText className="h-4 w-4" /> Export Excel
            </button>
            <button className="px-4 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800 transition text-sm flex items-center gap-1">
              <File className="h-4 w-4" /> Export PDF
            </button>
          </div>
          <div className="rounded-lg overflow-hidden bg-white shadow-sm">
            <table className="table-auto  w-full">
              <thead className="bg-blue-50 text-blue-700">
                <tr>
                  <th className="px-6 py-3 border-b text-left">Name / Email</th>
                  <th className="px-6 py-3 border-b text-left">Country</th>
                  <th className="px-6 py-3 border-b text-center">Level</th>
                  <th className="px-6 py-3 border-b text-center">
                    Total Volume
                  </th>
                  <th className="px-6 py-3 border-b text-center">
                    Total Earned
                  </th>
                  <th className="px-6 py-3 border-b text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {ibData.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-12 text-gray-400 text-center">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <Users className="h-12 w-12 text-blue-100" />
                        <span className="font-medium">
                          No IB partners found
                        </span>
                        <span>
                          IB partners will appear here once you have referrals.
                        </span>
                      </div>
                    </td>
                  </tr>
                )}

                {ibData.map((ib, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-6 py-3 border-b text-left">{ib.name}</td>
                    <td className="px-6 py-3 border-b text-left">
                      {ib.country}
                    </td>
                    <td className="px-6 py-3 border-b text-center">
                      {ib.level}
                    </td>
                    <td className="px-6 py-3 border-b text-center">
                      {ib.totalVolume}
                    </td>
                    <td className="px-6 py-3 border-b text-center">
                      {ib.totalEarned}
                    </td>
                    <td className="px-6 py-3 border-b text-center text-indigo-600 font-medium cursor-pointer hover:underline">
                      View
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------------- Commission Card Component ---------------- */
function CommissionCard({ icon, title, value, subtitle, color }: any) {
  return (
    <div
      className={`flex flex-col gap-1 p-4 rounded-lg shadow-md bg-gradient-to-br ${color} hover:scale-105 transition transform`}
    >
      <div className="flex items-center gap-2">{icon}</div>
      <div className="text-sm font-medium text-white">{title}</div>
      <div className="text-lg font-bold text-white">{value}</div>
      <div className="text-xs text-white">{subtitle}</div>
    </div>
  );
}
