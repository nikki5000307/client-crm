"use client";
import { useState } from "react";
import {
  ArrowRightLeft,
  Banknote,
  TrendingUp,
  Activity,
  Shield,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";

interface Account {
  _id: string;
  mt5Account: string;
  accountType: string;
  balance: number;
}

interface Transfer {
  _id: string;
  fromAccount: {
    _id: string;
    mt5Account: string;
    accountType: string;
  };
  toAccount: {
    _id: string;
    mt5Account: string;
    accountType: string;
  };
  amount: number;
  status: string;
  createdAt: string;
}

const accounts: Account[] = [
  {
    _id: "68babba61483fd7f4590ae3c",
    mt5Account: "250905274",
    accountType: "BASIC",
    balance: 500,
  },
  {
    _id: "684a7e0f927bba36ce4ed859",
    mt5Account: "250612125",
    accountType: "GOLD",
    balance: 1200,
  },
];

const recentTransfers: Transfer[] = [
  {
    _id: "68bffb8b1483fd7f45933fca",
    fromAccount: {
      _id: "68babba61483fd7f4590ae3c",
      mt5Account: "250905274",
      accountType: "BASIC",
    },
    toAccount: {
      _id: "684a7e0f927bba36ce4ed859",
      mt5Account: "250612125",
      accountType: "GOLD",
    },
    amount: 100,
    status: "Failed",
    createdAt: "2025-09-09T10:03:55.288Z",
  },
  {
    _id: "68bffb831483fd7f45933fbf",
    fromAccount: {
      _id: "68babba61483fd7f4590ae3c",
      mt5Account: "250905274",
      accountType: "BASIC",
    },
    toAccount: {
      _id: "684a7e0f927bba36ce4ed859",
      mt5Account: "250612125",
      accountType: "GOLD",
    },
    amount: 100,
    status: "Failed",
    createdAt: "2025-09-09T10:03:47.243Z",
  },
  {
    _id: "68bffa2c1483fd7f45933dfb",
    fromAccount: {
      _id: "68babba61483fd7f4590ae3c",
      mt5Account: "250905274",
      accountType: "BASIC",
    },
    toAccount: {
      _id: "684a7e0f927bba36ce4ed859",
      mt5Account: "250612125",
      accountType: "GOLD",
    },
    amount: 100,
    status: "Failed",
    createdAt: "2025-09-09T09:58:04.173Z",
  },
  {
    _id: "68bffa241483fd7f45933df6",
    fromAccount: {
      _id: "68babba61483fd7f4590ae3c",
      mt5Account: "250905274",
      accountType: "BASIC",
    },
    toAccount: {
      _id: "684a7e0f927bba36ce4ed859",
      mt5Account: "250612125",
      accountType: "GOLD",
    },
    amount: 100,
    status: "Failed",
    createdAt: "2025-09-09T09:57:56.233Z",
  },
];

export default function TransferPage() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Transfer submitted:
From: ${from}
To: ${to}
Amount: $${amount}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Enhanced Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl"
        >
          <div className="relative mb-3 bg-gradient-to-r from-blue-600 via-sky-300 to-blue-600 border border-gray-200 rounded-3xl p-8 text-center ">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full mb-4 mt-4">
              <ArrowRightLeft className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-white">Transfer Funds</h2>
            <p className="text-white text-lg mt-4">
              Instant transfers between your accounts
            </p>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 ">
          {/* Account Balances */}
          <div className="col-span-2 relative">
            <div className="absolute inset-0 bg-white rounded-3xl blur-2xl"></div>
            <div className="relative bg-white border border-gray-200 rounded-3xl p-8 h-155 w-200 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-xl">
                  <Banknote className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Account Balances
                </h3>
              </div>

              <div className="grid gap-4">
                {accounts.map((acc) => (
                  <div
                    key={acc._id}
                    className="group relative overflow-hidden bg-white hover:bg-gray-50 border border-gray-200 rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] shadow-sm"
                  >
                    <div className="relative flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div
                          className={`p-3 rounded-xl ${
                            acc.accountType === "GOLD"
                              ? "bg-gradient-to-r from-yellow-400 to-orange-400"
                              : "bg-gradient-to-r from-slate-400 to-slate-600"
                          }`}
                        >
                          {acc.accountType === "GOLD" ? (
                            <Shield className="w-6 h-6 text-white" />
                          ) : (
                            <Activity className="w-6 h-6 text-white" />
                          )}
                        </div>
                        <div>
                          <div className="text-gray-500 text-sm font-medium uppercase tracking-wider">
                            {acc.accountType} Account
                          </div>
                          <div className="text-gray-900 font-mono text-lg">
                            {acc.mt5Account}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-gray-500 text-sm">Balance</div>
                        <div className="text-3xl font-bold text-gray-900">
                          ${acc.balance.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Transfer Form */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-pink-100 rounded-3xl blur-2xl"></div>
            <div className="relative bg-white border border-gray-200 rounded-3xl p-8 w-110 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-xl">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Transfer Amount
                </h3>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-3 uppercase tracking-wider">
                    From Account
                  </label>
                  <select
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-4 text-gray-900 focus:ring-2 focus:ring-purple-400 outline-none transition-all"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                  >
                    <option value="">Select account</option>
                    {accounts.map((acc) => (
                      <option key={acc._id} value={acc.mt5Account}>
                        {acc.accountType} - {acc.mt5Account}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-3 uppercase tracking-wider">
                    To Account
                  </label>
                  <select
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-4 text-gray-900 focus:ring-2 focus:ring-purple-400 outline-none transition-all"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                  >
                    <option value="">Select account</option>
                    {accounts.map((acc) => (
                      <option key={acc._id} value={acc.mt5Account}>
                        {acc.accountType} - {acc.mt5Account}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-3 uppercase tracking-wider">
                    Amount ($)
                  </label>
                  <input
                    type="number"
                    min={10}
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-4 text-gray-900 text-xl font-semibold focus:ring-2 focus:ring-purple-400 outline-none transition-all placeholder-gray-400"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount"
                  />
                  <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-xl">
                    <p className="text-blue-700 text-sm">
                      💡 Minimum transfer: $10. Transfers between accounts are
                      processed instantly.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() =>
                    handleTransfer({
                      preventDefault: () => {},
                    } as React.FormEvent)
                  }
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
                >
                  <ArrowRightLeft className="w-5 h-5" />
                  Transfer Funds
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Transfers */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-100 to-red-100 rounded-3xl blur-2xl"></div>
          <div className="relative bg-white border border-gray-200 rounded-3xl p-8 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-orange-400 to-red-400 rounded-xl">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Recent Transfers
              </h3>
            </div>

            <div className="overflow-x-auto">
              <div className="grid gap-4 min-w-full">
                {recentTransfers.map((t) => (
                  <div
                    key={t._id}
                    className="bg-white hover:bg-gray-50 border border-gray-200 rounded-2xl p-6 transition-all duration-300 hover:scale-[1.01] shadow-sm"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-lg">
                          <ArrowRightLeft className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <div className="text-gray-900 font-medium">
                            {new Date(t.createdAt).toLocaleString()}
                          </div>
                          <div className="text-gray-500 text-sm">
                            {t.fromAccount.accountType} (
                            {t.fromAccount.mt5Account}) →{" "}
                            {t.toAccount.accountType} ({t.toAccount.mt5Account})
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-2xl font-bold text-gray-900">
                          ${t.amount}
                        </div>
                        <span
                          className={`px-4 py-2 rounded-full text-sm font-bold border-2 ${
                            t.status === "Success"
                              ? "bg-green-100 text-green-700 border-green-300"
                              : t.status === "Failed"
                                ? "bg-red-100 text-red-700 border-red-300"
                                : "bg-yellow-100 text-yellow-700 border-yellow-300"
                          }`}
                        >
                          {t.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
