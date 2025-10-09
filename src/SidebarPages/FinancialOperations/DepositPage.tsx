"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { LucideBadgeDollarSign, Filter, X } from "lucide-react";

export default function DepositPage() {
  const [openModal, setOpenModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    status: "all",
    accountType: "all",
    dateFrom: "",
    dateTo: "",
  });

  const filterRef = useRef<HTMLDivElement>(null);

  const handleFilterChange = (key: keyof typeof filters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      status: "all",
      accountType: "all",
      dateFrom: "",
      dateTo: "",
    });
  };

  const hasActiveFilters =
    filters.status !== "all" ||
    filters.accountType !== "all" ||
    filters.dateFrom !== "" ||
    filters.dateTo !== "";

  // Close filter dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        filterRef.current &&
        !filterRef.current.contains(event.target as Node)
      ) {
        setShowFilters(false);
      }
    };

    if (showFilters) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showFilters]);

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-sky-300 to-blue-600 rounded-3xl shadow-2xl"
        >
          <div className="relative text-center py-8 px-10">
            <div className="flex items-center justify-center w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full">
              <LucideBadgeDollarSign className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-4xl font-bold text-white mb-4 tracking-tight">
              Deposit Funds
            </h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
              You can deposit funds via Bank Transfer or E-Wallet. Click below
              to start.
            </p>
          </div>
        </motion.div>

        {/* Main Content Card */}
        <div className="relative group">
          <div className="relative bg-white border border-gray-200 rounded-3xl shadow-xl overflow-hidden">
            {/* Header Section */}
            <div className="relative flex items-center justify-between p-8 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-400 rounded-xl flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Recent Deposits
                </h2>
              </div>

              <div className="flex items-center space-x-3">
                {/* Filter Button */}
                <div className="relative" ref={filterRef}>
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className={`group relative overflow-hidden px-6 py-4 rounded-2xl font-semibold shadow-lg transform hover:scale-105 transition-all duration-300 ${
                      hasActiveFilters
                        ? "bg-gradient-to-r from-purple-600 to-purple-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <div className="relative flex items-center space-x-2">
                      <Filter className="w-5 h-5" />
                      <span>Filters</span>
                      {hasActiveFilters && (
                        <span className="ml-1 px-2 py-0.5 bg-white/30 rounded-full text-xs">
                          Active
                        </span>
                      )}
                    </div>
                  </button>

                  {/* Filter Dropdown */}
                  {showFilters && (
                    <div className="absolute right-0 mt-2 w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50">
                      <div className="p-6 space-y-4">
                        {/* Header */}
                        <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                          <h3 className="text-lg font-bold text-gray-900">
                            Filter Deposits
                          </h3>
                          <button
                            onClick={() => setShowFilters(false)}
                            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <X className="w-5 h-5 text-gray-500" />
                          </button>
                        </div>

                        {/* Status Filter */}
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Status
                          </label>
                          <select
                            value={filters.status}
                            onChange={(e) =>
                              handleFilterChange("status", e.target.value)
                            }
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-xl bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all cursor-pointer hover:border-gray-400"
                          >
                            <option value="all">All Statuses</option>
                            <option value="approved">Approved</option>
                            <option value="pending">Pending</option>
                          </select>
                        </div>

                        {/* Account Type Filter */}
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Account Type
                          </label>
                          <select
                            value={filters.accountType}
                            onChange={(e) =>
                              handleFilterChange("accountType", e.target.value)
                            }
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-xl bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all cursor-pointer hover:border-gray-400"
                          >
                            <option value="all">All Types</option>
                            <option value="ECN">ECN</option>
                            <option value="BASIC">BASIC</option>
                            <option value="ELITE">ELITE</option>
                          </select>
                        </div>

                        {/* Date Range Filter */}
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Date Range
                          </label>
                          <div className="space-y-2">
                            <input
                              type="date"
                              value={filters.dateFrom}
                              onChange={(e) =>
                                handleFilterChange("dateFrom", e.target.value)
                              }
                              className="w-full px-4 py-2.5 border border-gray-300 rounded-xl bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all cursor-pointer hover:border-gray-400"
                            />
                            <input
                              type="date"
                              value={filters.dateTo}
                              onChange={(e) =>
                                handleFilterChange("dateTo", e.target.value)
                              }
                              className="w-full px-4 py-2.5 border border-gray-300 rounded-xl bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all cursor-pointer hover:border-gray-400"
                            />
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2 pt-2">
                          <button
                            onClick={clearFilters}
                            className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                          >
                            Clear All
                          </button>
                          <button
                            onClick={() => setShowFilters(false)}
                            className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                          >
                            Apply Filters
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Make Deposit Button */}
                <button
                  onClick={() => setOpenModal(true)}
                  className="group relative overflow-hidden px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl text-white font-semibold shadow-lg transform hover:scale-105 transition-all duration-300"
                >
                  <div className="absolute inset-0 hover:bg-blue-700"></div>
                  <div className="relative flex items-center space-x-2">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                    <span>Make a Deposit</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Table Section */}
            <div className="relative p-8">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 bg-blue-50">
                      <th className="text-left px-6 py-4 text-blue-600 font-medium text-sm uppercase tracking-wider">
                        Account
                      </th>
                      <th className="text-left px-6 py-4 text-blue-600 font-medium text-sm uppercase tracking-wider">
                        Type
                      </th>
                      <th className="text-left px-6 py-4 text-blue-600 font-medium text-sm uppercase tracking-wider">
                        Method
                      </th>
                      <th className="text-left px-6 py-4 text-blue-600 font-medium text-sm uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="text-left px-6 py-4 text-blue-600 font-medium text-sm uppercase tracking-wider">
                        Date Initiated
                      </th>
                      <th className="text-left px-6 py-4 text-blue-600 font-medium text-sm uppercase tracking-wider">
                        Processed Date
                      </th>
                      <th className="text-left px-6 py-4 text-blue-600 font-medium text-sm uppercase tracking-wider">
                        Time Taken
                      </th>
                      <th className="text-left px-6 py-4 text-blue-600 font-medium text-sm uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-200">
                    {/* Row 1 */}
                    <tr className="hover:bg-gray-50 transition-colors duration-200">
                      <td className="px-6 py-4 text-gray-500 font-mono">
                        250901271
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700 border border-purple-200">
                          ECN
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-700">Bank Account</td>
                      <td className="px-6 py-4 text-gray-900 font-semibold">
                        $200.00
                      </td>
                      <td className="px-6 py-4 text-gray-900">
                        <div className=" font-medium">Sep 2, 2025</div>
                        <div className="text-sm px-1">02:25 AM</div>
                      </td>
                      <td className="px-6 py-4 text-gray-900">
                        <div className=" font-medium">Sep 2, 2025</div>
                        <div className="text-sm px-1">02:26 AM</div>
                      </td>
                      <td className="px-6 py-4 text-gray-600 font-mono">
                        00:01:20
                        <div className="text-sm px-1">0 Days</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-600 border border-emerald-200">
                          Approved
                        </span>
                      </td>
                    </tr>

                    {/* Row 2 */}
                    <tr className="hover:bg-gray-50 transition-colors duration-200">
                      <td className="px-6 py-4 text-gray-500 font-mono">
                        250612125
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 border border-blue-200">
                          BASIC
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-700">Crypto Wallet</td>
                      <td className="px-6 py-4 text-gray-900 font-semibold">
                        $100.00
                      </td>
                      <td className="px-6 py-4 text-gray-900">
                        <div className=" font-medium"> Aug 14, 2025</div>
                        <div className="text-sm px-1">08:23 AM</div>
                      </td>
                      <td className="px-6 py-4 text-gray-900">
                        <div className=" font-medium">Aug 14, 2025</div>
                        <div className="text-sm px-1">08:27 AM</div>
                      </td>
                      <td className="px-6 py-4 text-gray-600 font-mono">
                        00:03:01
                        <div className="text-sm px-1">0 Days</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-600 border border-emerald-200">
                          Approved
                        </span>
                      </td>
                    </tr>

                    {/* Row 3 */}
                    <tr className="hover:bg-gray-50 transition-colors duration-200">
                      <td className="px-6 py-4 text-gray-500 font-mono">
                        250901272
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700 border border-yellow-200">
                          ELITE
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-700">Bank Account</td>
                      <td className="px-6 py-4 text-gray-900 font-semibold">
                        $300.00
                      </td>
                      <td className="px-6 py-4 text-gray-900 ">
                        <div className="font-medium"> Jun 12, 2025 </div>
                        <div className="text-sm px-1">10:25 AM</div>
                      </td>
                      <td className="px-6 py-4 text-gray-900">
                        <div className=" font-medium">Sep 2, 2025</div>
                        <div className="text-sm px-1">10:25 AM</div>
                      </td>
                      <td className="px-6 py-4 text-gray-600 font-mono">
                        00:00:54
                        <div className="text-sm px-1">0 Days</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-600 border border-amber-200">
                          Pending
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Orbs */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        {/* Deposit Modal */}
        {openModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4">
              <h2 className="text-2xl font-bold mb-4">Make a Deposit</h2>
              <p className="text-gray-600 mb-6">
                Choose your deposit method to continue.
              </p>
              <button
                onClick={() => setOpenModal(false)}
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
