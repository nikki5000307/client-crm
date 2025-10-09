"use client";

import { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MoreHorizontal,
  Eye,
  EyeOff,
  Copy,
  CreditCard,
  TrendingUp,
  Plus,
  Settings,
  Activity,
  ArrowUpRight,
  ArrowDownLeft,
  ChevronDown,
  ChevronUp,
  Calendar,
} from "lucide-react";

interface Transaction {
  id: number;
  type: "deposit" | "withdrawal";
  amount: string;
  date: string;
  timetaken: string;
  status: "completed" | "pending" | "failed";
  method: string;
}

interface Account {
  id: number;
  accountNumber: string;
  name: string;
  platform: string;
  leverage: string;
  balance: string;
  equity: string;
  profitLoss: string;
  status: string;
  transactions: Transaction[];
}
function getRandomTimeFormatted(): string {
  const hours = Math.floor(Math.random() * 24);
  const minutes = Math.floor(Math.random() * 60);
  const seconds = Math.floor(Math.random() * 60);

  return `${hours} hrs ${minutes} mins ${seconds} secs`;
}

const generateRandomTransactions = (): Transaction[] => {
  const types: ("deposit" | "withdrawal")[] = ["deposit", "withdrawal"];
  const statuses: ("completed" | "pending" | "failed")[] = [
    "completed",
    "pending",
    "failed",
  ];
  const methods = [
    "Bank Transfer",
    "Credit Card",
    "PayPal",
    "Wire Transfer",
    "Crypto",
  ];

  const transactions: Transaction[] = [];

  for (let i = 1; i <= 15; i++) {
    const randomDate = new Date(
      Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000
    );
    transactions.push({
      id: i,
      type: types[Math.floor(Math.random() * types.length)],
      amount: `$${(Math.random() * 5000 + 100).toFixed(2)}`,
      date: randomDate.toISOString().split("T")[0],
      timetaken: getRandomTimeFormatted(),
      status: statuses[Math.floor(Math.random() * statuses.length)],
      method: methods[Math.floor(Math.random() * methods.length)],
    });
  }

  return transactions.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
};

const initialAccounts: Account[] = [
  {
    id: 1,
    accountNumber: "ACC12345",
    name: "ECN Account",
    platform: "MT5",
    leverage: "1:100",
    balance: "$3,000.00",
    equity: "$3,200.00",
    profitLoss: "+$200.00",
    status: "Active",
    transactions: generateRandomTransactions(),
  },
  {
    id: 2,
    accountNumber: "ACC67890",
    name: "Elite Account",
    platform: "MT4",
    leverage: "1:200",
    balance: "$3,293.80",
    equity: "$3,199.58",
    profitLoss: "-$94.22",
    status: "Inactive",
    transactions: generateRandomTransactions(),
  },
  {
    id: 3,
    accountNumber: "ACC67891",
    name: "Basic Account",
    platform: "MT4",
    leverage: "1:200",
    balance: "$3,293.80",
    equity: "$3,199.58",
    profitLoss: "-$94.22",
    status: "Active",
    transactions: generateRandomTransactions(),
  },
];

export default function AccountList() {
  const [accounts, setAccounts] = useState(initialAccounts);
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);

  const [showInvestor, setShowInvestor] = useState(false);
  const [showMaster, setShowMaster] = useState(false);
  const [expandedAccount, setExpandedAccount] = useState<number | null>(null);

  const [showFilterMenu, setShowFilterMenu] = useState(false);

  const [dateFilter, setDateFilter] = useState("Today");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Click outside handler
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowFilterMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  const handleDeposit = (accountId: number) => {
    // Redirect to deposit page
    window.location.href = `/deposit?account=${accountId}`;
  };

  const handleWithdrawal = (accountId: number) => {
    // Redirect to withdrawal page
    window.location.href = `/withdrawal?account=${accountId}`;
  };

  const filterTransactions = (transactions: Transaction[]) => {
    const now = new Date();
    const filterDate = new Date();

    switch (dateFilter) {
      case "1day":
        filterDate.setDate(now.getDate() - 1);
        break;
      case "7days":
        filterDate.setDate(now.getDate() - 7);
        break;
      case "14days":
        filterDate.setDate(now.getDate() - 14);
        break;
      case "30days":
        filterDate.setDate(now.getDate() - 30);
        break;
      case "60days":
        filterDate.setDate(now.getDate() - 60);
        break;
      case "90days":
        filterDate.setDate(now.getDate() - 90);
        break;

      default:
        return transactions;
    }

    return transactions.filter(
      (transaction) => new Date(transaction.date) >= filterDate
    );
  };

  const getFilterLabel = () => {
    switch (dateFilter) {
      case "Today":
        return "Today";
      case "7days":
        return "Last 7 Days";
      case "14days":
        return "Last 14 Days";
      case "30days":
        return "Last 30 Days";
      case "60days":
        return "Last 60 Days";
      case "90days":
        return "Last 90 Days";
      default:
        return "Select";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-2">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto space-y-8"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-gradient-to-r from-blue-600 via-sky-300 to-blue-600 border border-gray-200 shadow-xl rounded-3xl py-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full mb-6 shadow-lg">
              <CreditCard className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-6">
              My Trading Accounts
            </h1>
            <p className="text-white text-lg">
              Manage and monitor all your trading accounts in one place.
            </p>
          </div>
        </motion.div>

        {/* Account Summary Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 shadow-md rounded-2xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-xl text-white">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm uppercase tracking-wider">
                    Total Balance
                  </p>
                  <p className="text-3xl font-bold text-gray-800">$6,293.80</p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 shadow-md rounded-2xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-xl text-white">
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm uppercase tracking-wider">
                    Total Equity
                  </p>
                  <p className="text-3xl font-bold text-gray-800">$6,399.58</p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 shadow-md rounded-2xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-xl text-white">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm uppercase tracking-wider">
                    Profit/Loss
                  </p>
                  <p className="text-3xl font-bold text-green-500">+$105.78</p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => (window.location.href = "/open-account")}
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-4 px-6 rounded-2xl shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
          >
            <Plus className="w-6 h-6" />
            Open New Account
          </button>
        </motion.div>

        {/* Accounts Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid gap-6"
        >
          {accounts.map((acc, index) => (
            <motion.div
              key={acc.id}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border border-gray-200 shadow-lg rounded-3xl overflow-hidden"
            >
              {/* Main Account Card */}
              <div
                className="p-8 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() =>
                  setExpandedAccount(expandedAccount === acc.id ? null : acc.id)
                }
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Account Info */}
                  <div className="lg:col-span-3">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-xl text-white bg-gradient-to-r from-blue-400 to-cyan-400">
                        <CreditCard className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">
                          {acc.name}
                        </h3>
                        <p className="text-gray-500 font-mono">
                          {acc.accountNumber}
                        </p>
                        <div className="flex gap-2 mt-2">
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700 border border-gray-300">
                            {acc.platform}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Trading Info */}
                  <div className="lg:col-span-2 text-center">
                    <p className="text-gray-500 text-sm uppercase tracking-wider mb-2">
                      Leverage
                    </p>
                    <p className="text-2xl font-bold text-gray-800">
                      {acc.leverage}
                    </p>
                  </div>

                  {/* Financial Info */}
                  <div className="lg:col-span-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <p className="text-gray-500 text-sm uppercase tracking-wider mb-2">
                        Balance
                      </p>
                      <p className="text-xl font-bold text-gray-800">
                        {acc.balance}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-gray-500 text-sm uppercase tracking-wider mb-2">
                        Equity
                      </p>
                      <p className="text-xl font-bold text-gray-800">
                        {acc.equity}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-gray-500 text-sm uppercase tracking-wider mb-2">
                        P&L
                      </p>
                      <p
                        className={`text-xl font-bold ${
                          acc.profitLoss.startsWith("+")
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {acc.profitLoss}
                      </p>
                    </div>
                  </div>

                  {/* Status & Actions */}
                  <div className="lg:col-span-3 flex items-center justify-between gap-4">
                    {/* Deposit/Withdraw Buttons */}
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeposit(acc.id);
                        }}
                        className="p-2 rounded-lg bg-green-100 hover:bg-green-200 text-green-700 transition-colors"
                        title="Deposit"
                      >
                        <ArrowDownLeft className="h-5 w-5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleWithdrawal(acc.id);
                        }}
                        className="p-2 rounded-lg bg-red-100 hover:bg-red-200 text-red-700 transition-colors"
                        title="Withdraw"
                      >
                        <ArrowUpRight className="h-5 w-5" />
                      </button>
                    </div>

                    <span
                      className={`px-4 py-2 rounded-full text-sm font-bold border ${
                        acc.status === "Active"
                          ? "bg-green-100 text-green-700 border-green-300"
                          : "bg-gray-100 text-gray-700 border-gray-300"
                      }`}
                    >
                      {acc.status}
                    </span>

                    <div className="flex items-center gap-2">
                      {expandedAccount === acc.id ? (
                        <ChevronUp className="h-5 w-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-400" />
                      )}

                      <div className="relative">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenu(openMenu === acc.id ? null : acc.id);
                          }}
                          className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                        >
                          <MoreHorizontal className="h-5 w-5 text-gray-700" />
                        </button>

                        {openMenu === acc.id && (
                          <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-xl shadow-2xl z-10 overflow-hidden">
                            <button
                              onClick={() => {
                                setSelectedAccount(acc);
                                setOpenMenu(null);
                              }}
                              className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-3"
                            >
                              <Settings className="w-4 h-4" />
                              Edit Account
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Expanded Account Details */}
              <AnimatePresence>
                {expandedAccount === acc.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-gray-200 bg-gray-50"
                  >
                    <div className="p-8 space-y-6">
                      {/* Additional Account Stats */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-lg text-white">
                              <TrendingUp className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-gray-500 text-xs uppercase tracking-wider">
                                Balance
                              </p>
                              <p className="text-lg font-bold text-gray-800">
                                {acc.balance}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-lg text-white">
                              <Activity className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-gray-500 text-xs uppercase tracking-wider">
                                Equity
                              </p>
                              <p className="text-lg font-bold text-gray-800">
                                {acc.equity}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg text-white">
                              <TrendingUp className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-gray-500 text-xs uppercase tracking-wider">
                                P&L
                              </p>
                              <p
                                className={`text-lg font-bold ${acc.profitLoss.startsWith("+") ? "text-green-600" : "text-red-600"}`}
                              >
                                {acc.profitLoss}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Filter and Transactions */}
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <h3 className="text-lg font-bold text-gray-800">
                            Transaction History
                          </h3>
                          <div className="p-4">
                            {/* Filter Dropdown */}
                            <div
                              className="relative inline-block"
                              ref={dropdownRef}
                            >
                              <button
                                onClick={() =>
                                  setShowFilterMenu(!showFilterMenu)
                                }
                                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                              >
                                <Calendar className="w-4 h-4" />
                                <span className="text-sm">
                                  {getFilterLabel()}
                                </span>
                                <ChevronDown className="w-4 h-4" />
                              </button>

                              {showFilterMenu && (
                                <div className="absolute right-0 mt-2 w-48 mb-4 bg-white border border-gray-200 rounded-xl shadow-2xl z-30 overflow-hidden">
                                  <div className="py-2">
                                    {[
                                      "Today",
                                      "7days",
                                      "14days",
                                      "30days",
                                      "60days",
                                      "90days",
                                    ].map((filter) => (
                                      <button
                                        key={filter}
                                        onClick={() => {
                                          setDateFilter(filter);
                                          setShowFilterMenu(false);
                                        }}
                                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                                          dateFilter === filter
                                            ? "bg-blue-50 text-blue-700"
                                            : "text-gray-700"
                                        }`}
                                      >
                                        {filter === "Today" && "Today"}
                                        {filter === "7days" && "Last 7 Days"}
                                        {filter === "14days" && "Last 14 Days"}
                                        {filter === "30days" && "Last 30 Days"}
                                        {filter === "60days" && "Last 60 Days"}
                                        {filter === "90days" && "Last 90 Days"}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Transactions Table */}
                        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                          <div className="max-h-64 overflow-y-auto">
                            <table className="w-full text-left text-sm">
                              <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                  <th className="px-4 py-3">Type</th>
                                  <th className="px-4 py-3">Method</th>
                                  <th className="px-4 py-3 text-right">
                                    Amount
                                  </th>
                                  <th className="px-4 py-3 text-right">
                                    Time Taken
                                  </th>
                                  <th className="px-4 py-3 text-center">
                                    Status
                                  </th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-100">
                                {filterTransactions(acc.transactions).map(
                                  (transaction) => (
                                    <tr
                                      key={transaction.id}
                                      className="hover:bg-gray-50"
                                    >
                                      {/* Type + Icon */}
                                      <td className="px-4 py-3 flex items-center gap-3">
                                        <div
                                          className={`p-2 rounded-lg ${
                                            transaction.type === "deposit"
                                              ? "bg-green-100 text-green-700"
                                              : "bg-red-100 text-red-700"
                                          }`}
                                        >
                                          {transaction.type === "deposit" ? (
                                            <ArrowDownLeft className="w-4 h-4" />
                                          ) : (
                                            <ArrowUpRight className="w-4 h-4" />
                                          )}
                                        </div>
                                        <span className="font-medium text-gray-800 capitalize">
                                          {transaction.type}
                                        </span>
                                      </td>

                                      {/* Method */}
                                      <td className="px-4 py-3 text-gray-600">
                                        {transaction.method}
                                      </td>

                                      {/* Amount + Date */}
                                      <td className="px-4 py-3 text-right">
                                        <p
                                          className={`font-bold ${
                                            transaction.type === "deposit"
                                              ? "text-green-600"
                                              : "text-red-600"
                                          }`}
                                        >
                                          {transaction.type === "deposit"
                                            ? "+"
                                            : "-"}
                                          {transaction.amount}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                          {transaction.date}
                                        </p>
                                      </td>

                                      {/* Time Taken */}
                                      <td className="px-4 py-3 text-right text-sm font-medium text-gray-500">
                                        {transaction.timetaken}
                                      </td>

                                      {/* Status */}
                                      <td className="px-4 py-3 text-center">
                                        <span
                                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                                            transaction.status === "completed"
                                              ? "bg-green-100 text-green-700"
                                              : transaction.status === "pending"
                                                ? "bg-yellow-100 text-yellow-700"
                                                : "bg-red-100 text-red-700"
                                          }`}
                                        >
                                          {transaction.status}
                                        </span>
                                      </td>
                                    </tr>
                                  )
                                )}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* Edit Modal */}
        <AnimatePresence>
          {selectedAccount && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white border border-gray-200 rounded-3xl shadow-2xl w-full max-w-2xl p-8"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white">
                    <Settings className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-gray-800">
                      Edit Account
                    </h2>
                    <p className="text-gray-500">
                      {selectedAccount.accountNumber} |{" "}
                      {selectedAccount.leverage}
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Investor Password */}
                  <div className="space-y-3">
                    <label className="block text-gray-700 font-medium text-sm uppercase tracking-wider">
                      Current Master Password
                    </label>
                    <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl overflow-hidden">
                      <input
                        type={showInvestor ? "text" : "password"}
                        value="Inv123456"
                        readOnly
                        className="flex-1 px-4 py-3 bg-transparent text-gray-800 outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowInvestor(!showInvestor)}
                        className="p-3 text-gray-500 hover:text-gray-700 transition-colors"
                      >
                        {showInvestor ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy("Inv123456")}
                        className="p-3 text-gray-500 hover:text-gray-700 transition-colors"
                      >
                        <Copy size={20} />
                      </button>
                    </div>
                  </div>

                  {/* New Investor Password */}
                  <div className="space-y-3">
                    <label className="block text-gray-700 font-medium text-sm uppercase tracking-wider">
                      Create New Master Password
                    </label>
                    <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl overflow-hidden">
                      <input
                        type="text"
                        defaultValue="password"
                        placeholder="Enter New Password"
                        className="flex-1 px-4 py-3 bg-transparent text-gray-800 outline-none placeholder-gray-400"
                      />
                      <button
                        type="button"
                        onClick={() => setShowInvestor(!showInvestor)}
                        className="p-3 text-gray-500 hover:text-gray-700 transition-colors"
                      >
                        {showInvestor ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Master Password */}
                  <div className="space-y-3">
                    <label className="block text-gray-700 font-medium text-sm uppercase tracking-wider">
                      Current Invester Password
                    </label>
                    <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl overflow-hidden">
                      <input
                        type={showMaster ? "text" : "password"}
                        value="Mas654321"
                        readOnly
                        className="flex-1 px-4 py-3 bg-transparent text-gray-800 outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowMaster(!showMaster)}
                        className="p-3 text-gray-500 hover:text-gray-700 transition-colors"
                      >
                        {showMaster ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy("Mas654321")}
                        className="p-3 text-gray-500 hover:text-gray-700 transition-colors"
                      >
                        <Copy size={20} />
                      </button>
                    </div>
                  </div>

                  {/* New Master Password */}
                  <div className="space-y-3">
                    <label className="block text-gray-700 font-medium text-sm uppercase tracking-wider">
                      Create New Invester Password
                    </label>
                    <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl overflow-hidden">
                      <input
                        type="text"
                        defaultValue="password"
                        placeholder="Enter New Password"
                        className="flex-1 px-4 py-3 bg-transparent text-gray-800 outline-none placeholder-gray-400"
                      />
                      <button
                        type="button"
                        onClick={() => setShowMaster(!showMaster)}
                        className="p-3 text-gray-500 hover:text-gray-700 transition-colors"
                      >
                        {showMaster ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4 pt-8">
                  <button
                    onClick={() => setSelectedAccount(null)}
                    className="px-6 py-3 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      alert("Changes saved!");
                      setSelectedAccount(null);
                    }}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold hover:from-blue-600 hover:to-purple-700 transition-colors"
                  >
                    Save Changes
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.7; }
          33% { transform: translateY(-15px) rotate(2deg); opacity: 1; }
          66% { transform: translateY(5px) rotate(-1deg); opacity: 0.8; }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
        }

        .animate-slideInLeft {
          animation: slideInLeft 0.6s ease-out forwards;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .glow-card {
          box-shadow: 0 0 30px rgba(59, 130, 246, 0.3);
        }

        .glow-selected {
          box-shadow: 0 0 40px rgba(59, 130, 246, 0.6), inset 0 0 20px rgba(255, 255, 255, 0.1);
        }

        .glow-hover:hover {
          box-shadow: 0 0 25px rgba(59, 130, 246, 0.4);
        }

        .glow-form {
          box-shadow: 0 0 50px rgba(59, 130, 246, 0.2);
        }

        .glow-input {
          box-shadow: 0 0 15px rgba(59, 130, 246, 0.1);
        }

        .glow-card-mini {
          box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
        }

        .glow-details {
          box-shadow: 0 0 40px rgba(99, 102, 241, 0.2);
        }

        .glow-icon {
          box-shadow: 0 0 30px rgba(59, 130, 246, 0.4);
        }

        .glow-check {
          box-shadow: 0 0 20px rgba(34, 197, 94, 0.4);
        }

        .glow-button {
          box-shadow: 0 0 30px rgba(59, 130, 246, 0.5);
        }

        .glow-button:hover {
          box-shadow: 0 0 40px rgba(59, 130, 246, 0.7);
        }
        
        /* Enhanced scrollbar */
        ::-webkit-scrollbar {
          width: 10px;
        }
        
        ::-webkit-scrollbar-track {
          background: linear-gradient(45deg, #f1f5f9, #e2e8f0);
          border-radius: 5px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(45deg, #3b82f6, #6366f1);
          border-radius: 5px;
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.3);
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(45deg, #2563eb, #4f46e5);
          box-shadow: 0 0 15px rgba(59, 130, 246, 0.5);
        }

        /* Pulse animation for floating orbs */
        @keyframes pulse {
          0%, 100% { 
            transform: scale(1);
            opacity: 0.3;
          }
          50% { 
            transform: scale(1.1);
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  );
}
