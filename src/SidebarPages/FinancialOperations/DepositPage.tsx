"use client";

import { useState } from "react";
import DepositModal from "../../components/widgets/DepositModal";
import { motion } from "framer-motion";

import { LucideBadgeDollarSign } from "lucide-react";

export default function DepositPage() {
  const [openModal, setOpenModal] = useState(false);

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
          {/* Glow Effect 
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-blue-400 to-blue-600 rounded-3xl blur opacity-20 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>*/}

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

              <button
                onClick={() => setOpenModal(true)}
                className="group relative overflow-hidden px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl text-white font-semibold shadow-lg  transform hover:scale-105 transition-all duration-300"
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

            {/* Table Section */}
            <div className="relative p-8">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 bg-blue-50">
                      <th className="text-left px-6 py-4 text-blue-600 font-medium text-sm uppercase tracking-wider">
                        Date
                      </th>
                      <th className="text-left px-6 py-4 text-blue-600 font-medium text-sm uppercase tracking-wider">
                        Method
                      </th>
                      <th className="text-left px-6 py-4 text-blue-600 font-medium text-sm uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="text-left px-6 py-4 text-blue-600 font-medium text-sm uppercase tracking-wider">
                        Account
                      </th>
                      <th className="text-left px-6 py-4 text-blue-600 font-medium text-sm uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr className="hover:bg-gray-50 transition-colors duration-200">
                      <td className="px-6 py-4 text-gray-900 font-medium">
                        Sep 2, 2025
                      </td>
                      <td className="px-6 py-4 text-gray-700">Bank Account</td>
                      <td className="px-6 py-4 text-gray-900 font-semibold">
                        $200.00
                      </td>
                      <td className="px-6 py-4 text-gray-500 font-mono">
                        250901271
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-600 border border-emerald-200">
                          Approved
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors duration-200">
                      <td className="px-6 py-4 text-gray-900 font-medium">
                        Aug 14, 2025
                      </td>
                      <td className="px-6 py-4 text-gray-700">Crypto Wallet</td>
                      <td className="px-6 py-4 text-gray-900 font-semibold">
                        $100.00
                      </td>
                      <td className="px-6 py-4 text-gray-500 font-mono">
                        250612125
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-600 border border-emerald-200">
                          Approved
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors duration-200">
                      <td className="px-6 py-4 text-gray-900 font-medium">
                        Jun 12, 2025
                      </td>
                      <td className="px-6 py-4 text-gray-700">Bank Account</td>
                      <td className="px-6 py-4 text-gray-900 font-semibold">
                        $300.00
                      </td>
                      <td className="px-6 py-4 text-gray-500 font-mono">
                        250901272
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
        <DepositModal open={openModal} onClose={() => setOpenModal(false)} />
      </div>
    </div>
  );
}
