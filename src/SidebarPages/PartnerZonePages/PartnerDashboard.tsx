"use client";

import { useState } from "react";
import {
  Users,
  CreditCard,
  DollarSign,
  Users2,
  PlusCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function PartnerDashboard() {
  const [activeTab, setActiveTab] = useState<"partner" | "withdrawal">(
    "partner"
  );
  const navigate = useNavigate();

  return (
    <div className="min-h-screen p-4 bg-gray-50">
      <h1 className="text-3xl text-center bg-blue-50 font-bold mb-6">
        Partner Dashboard
      </h1>
      <div className="relative flex gap-0">
        {/* Left Vertical Cards */}
        <div className="flex flex-col gap-4 p-5 w-70">
          <DashboardCard
            icon={<Users className="h-6 w-6 text-blue-600" />}
            title="Total Commission"
            value="$0.00"
            subtitle="Lifetime Earnings"
            color="from-blue-100 to-blue-200"
          />
          <DashboardCard
            icon={<DollarSign className="h-6 w-6 text-green-600" />}
            title="Available Balance"
            value="$0.00"
            subtitle="Ready for withdrawal"
            color="from-green-100 to-green-200"
          />
          <DashboardCard
            icon={<CreditCard className="h-6 w-6 text-red-600" />}
            title="Total Withdrawn"
            value="$0.00"
            subtitle="Successfully Withdrawn"
            color="from-red-100 to-red-200"
          />
          <DashboardCard
            icon={<Users2 className="h-6 w-6 text-purple-600" />}
            title="Network Partners"
            value="0"
            subtitle="Active Referrals"
            color="from-purple-100 to-purple-200"
          />
        </div>

        {/* Right Table */}
        <div className="flex-1 p-4 py-8rounded-lg ">
          {/* Tabs */}
          <div className="flex gap-4 mb-6">
            <button
              className={`px-4 py-2 rounded-md font-medium ${
                activeTab === "partner"
                  ? "bg-blue-700 text-white"
                  : "bg-gray-100 text-gray-700"
              }`}
              onClick={() => setActiveTab("partner")}
            >
              Partner Details
            </button>
            <button
              className={`px-4 py-2 rounded-md font-medium ${
                activeTab === "withdrawal"
                  ? "bg-blue-700 text-white"
                  : "bg-gray-100 text-gray-700"
              }`}
              onClick={() => setActiveTab("withdrawal")}
            >
              Withdrawal History
            </button>
          </div>

          {/* Partner Details Table */}
          {activeTab === "partner" && (
            <div className="space-y-2">
              <div className="mt-4 rounded-lg overflow-auto bg-white shadow-sm">
                <table className="min-w-full table-fixed text-left border-collapse">
                  <thead className="bg-blue-50 text-blue-700 text-sm uppercase">
                    <tr>
                      <th className="px-6 py-3 border-b text-center">
                        Partner Info
                      </th>
                      <th className="px-6 py-3 border-b text-center">
                        Referral Code
                      </th>
                      <th className="px-6 py-3 border-b text-center">Level</th>
                      <th className="px-6 py-3 border-b text-center">
                        Total Volume
                      </th>
                      <th className="px-6 py-3 border-b text-center">
                        Total Balance
                      </th>
                      <th className="px-6 py-3 border-b text-center">
                        Total Equity
                      </th>
                      <th className="px-6 py-3 border-b text-center">
                        Commission Earned
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700 text-sm">
                    <tr className="odd:bg-white even:bg-gray-50">
                      <td
                        colSpan={7}
                        className="py-12 text-center text-gray-400"
                      >
                        <div className="flex flex-col items-center justify-center gap-2">
                          <Users2 className="h-12 w-12 text-gray-300" />
                          <span className="font-medium">No partners found</span>
                          <span>
                            Share your referral link to start growing your
                            network
                          </span>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Withdrawal History Table */}
          {activeTab === "withdrawal" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-semibold">Withdrawal History</h2>
                  <p className="text-gray-600">
                    Track all your withdrawal requests and their status
                  </p>
                </div>
                <button
                  onClick={() => navigate("/partner/withdrawal")}
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
                >
                  <PlusCircle className="h-5 w-5" />
                  New Withdrawal
                </button>
              </div>

              <div className="mt-4 border rounded-lg overflow-hidden bg-white shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-2 border-b">Date & Time</th>
                      <th className="px-4 py-2 border-b">Amount</th>
                      <th className="px-4 py-2 border-b">Method</th>
                      <th className="px-4 py-2 border-b">Status</th>
                      <th className="px-4 py-2 border-b">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td
                        colSpan={5}
                        className="text-center py-12 text-gray-400 flex flex-col items-center justify-center gap-2"
                      >
                        <CreditCard className="h-12 w-12 text-gray-300" />
                        <span className="font-medium">
                          No withdrawal history
                        </span>
                        <span>Your withdrawal requests will appear here</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-4">
                <button
                  onClick={() => navigate("/partner/withdrawal")}
                  className="px-4 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800 transition"
                >
                  Make First Withdrawal
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Dashboard Card ---------------- */
function DashboardCard({ icon, title, value, subtitle, color }: any) {
  return (
    <div
      className={`flex flex-col gap-2 p-4 rounded-xl text-left shadow-md bg-gradient-to-br ${color} hover:scale-105 transition transform`}
    >
      <div className="flex items-center gap-2">{icon}</div>
      <div className="text-lg font-semibold text-gray-900">{title}</div>
      <div className="text-2xl font-bold text-gray-900">{value}</div>
      <div className="text-sm text-gray-700">{subtitle}</div>
    </div>
  );
}
