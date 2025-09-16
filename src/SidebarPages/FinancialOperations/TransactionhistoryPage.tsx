"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Filter,
  Download,
  Plus,
  Calendar,
  TrendingUp,
} from "lucide-react";

const transactions = [
  {
    id: 1,
    date: "Sep 9, 2025, 3:33 PM",
    type: "Transfer",
    description: "Internal Transfer",
    amount: -100,
    account: "250905274",
    status: "Failed",
  },
  {
    id: 2,
    date: "Sep 9, 2025, 3:33 PM",
    type: "Deposit",
    description: "Bank Deposit",
    amount: 200,
    account: "250612125",
    status: "Success",
  },
  {
    id: 3,
    date: "Sep 10, 2025, 4:00 PM",
    type: "Withdrawal",
    description: "ATM Withdrawal",
    amount: -50,
    account: "250905274",
    status: "Success",
  },
];

export default function TransactionHistoryPage() {
  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterType, setFilterType] = useState("All");

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setFilterOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Filtered Transactions
  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch = tx.description
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesFilter = filterType === "All" ? true : tx.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="container mx-auto space-y-8"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-sky-300 to-blue-600 rounded-3xl shadow-xl"
        >
          <div className="relative text-center py-16 px-8">
            <div className="flex items-center justify-center w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full">
              <TrendingUp className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-center text-white">
              Transaction History
            </h1>
            <p className="text-white text-center mt-2 text-lg">
              View and filter all your account transactions.
            </p>
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-white rounded-3xl blur-3xl"></div>
          <div className="relative bg-white/80 backdrop-blur-lg border border-white/30 rounded-3xl shadow-2xl overflow-hidden">
            {/* Enhanced Top Bar */}
            <div className="bg-white p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                {/* Search Section */}
                <div className="flex-1 max-w-md">
                  <div className="relative group">
                    <div className="relative flex items-center">
                      <Search className="absolute left-4 h-5 w-5 text-gray-500 z-10" />
                      <input
                        type="text"
                        placeholder="Search transactions..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-white/70 backdrop-blur border border-white/30 rounded-2xl focus:ring-2 focus:ring-blue-500/50 focus:border-transparent outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div
                  className="flex flex-wrap gap-3 relative"
                  ref={dropdownRef}
                >
                  <button
                    onClick={() => setFilterOpen((prev) => !prev)}
                    className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-400 to-blue-600 backdrop-blur border border-white/30 rounded-2xl hover:bg-white/90 hover:shadow-lg transition-all duration-300"
                  >
                    <Filter
                      size={18}
                      className="text-white group-hover:text-blue-800 transition-colors"
                    />
                    <span className="font-medium text-white">
                      {filterType === "All" ? "Filter" : filterType}
                    </span>
                  </button>

                  {/* Dropdown */}
                  {filterOpen && (
                    <div className="absolute top-full mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-20">
                      {["All", "Deposit", "Withdrawal", "Transfer"].map(
                        (option) => (
                          <button
                            key={option}
                            onClick={() => {
                              setFilterType(option);
                              setFilterOpen(false);
                            }}
                            className={`block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-100 ${
                              filterType === option
                                ? "bg-blue-50 font-semibold"
                                : ""
                            }`}
                          >
                            {option === "All" ? "All Transactions" : option}
                          </button>
                        )
                      )}
                    </div>
                  )}

                  <button className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-2xl hover:shadow-lg hover:scale-105 transition-all duration-300">
                    <Download
                      size={18}
                      className="group-hover:rotate-12 transition-transform"
                    />
                    <span className="font-medium">Export</span>
                  </button>

                  <button className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-2xl hover:shadow-lg hover:scale-105 transition-all duration-300">
                    <Plus
                      size={18}
                      className="group-hover:rotate-90 transition-transform"
                    />
                    <span className="font-medium">New Transaction</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Enhanced Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-100/50 to-purple-100/50">
                    <th className="px-8 py-6 text-left text-sm font-bold text-blue-700 uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        Date & Time
                      </div>
                    </th>
                    <th className="px-8 py-6 text-left text-sm font-bold text-blue-700 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-8 py-6 text-left text-sm font-bold text-blue-700 uppercase tracking-wider">
                      Description
                    </th>
                    <th className="px-8 py-6 text-left text-sm font-bold text-blue-700 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-8 py-6 text-left text-sm font-bold text-blue-700 uppercase tracking-wider">
                      Account
                    </th>
                    <th className="px-8 py-6 text-left text-sm font-bold text-blue-700 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredTransactions.map((tx, index) => (
                    <motion.tr
                      key={tx.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="group hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-purple-50/50 transition-all duration-300"
                    >
                      <td className="px-8 py-6 text-gray-900 font-medium">
                        {tx.date}
                      </td>
                      <td className="px-8 py-6">
                        <span className="inline-flex px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700">
                          {tx.type}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-gray-700 font-medium">
                        {tx.description}
                      </td>
                      <td className="px-8 py-6">
                        <span
                          className={`text-lg font-bold ${
                            tx.amount < 0 ? "text-red-500" : "text-emerald-500"
                          }`}
                        >
                          {tx.amount < 0
                            ? `-$${Math.abs(tx.amount).toFixed(2)}`
                            : `+$${tx.amount.toFixed(2)}`}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <code className="px-3 py-1 bg-gray-100 rounded-lg text-gray-700 font-mono text-sm">
                          {tx.account}
                        </code>
                      </td>
                      <td className="px-8 py-6">
                        <span
                          className={`inline-flex px-4 py-2 rounded-full text-sm font-bold border-2 ${
                            tx.status === "Success"
                              ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                              : tx.status === "Failed"
                                ? "bg-red-100 text-red-700 border-red-200"
                                : "bg-yellow-100 text-yellow-700 border-yellow-200"
                          }`}
                        >
                          {tx.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
