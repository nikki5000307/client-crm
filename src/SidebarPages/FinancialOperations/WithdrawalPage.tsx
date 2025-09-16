"use client";

import { useState } from "react";
import {
  DollarSign,
  CreditCard,
  Building2,
  TrendingDown,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { motion } from "framer-motion";

type WithdrawalForm = {
  account: string;
  amount: string;
  method: string;
  // Bank transfer fields
  bankName?: string;
  accountHolderName?: string;
  accountNumber?: string;
  ifscCode?: string;
  // E-wallet fields
  walletType?: string;
  walletAddress?: string;
};

const availableBalances = [
  {
    account: "250905274 (BASIC)",
    balance: "$3,893.62",
    color: "from-blue-500 to-indigo-600",
    accountType: "BASIC",
    accountNumber: "250905274",
  },
  {
    account: "250612125 (GOLD)",
    balance: "$1,728.50",
    color: "from-yellow-500 to-orange-600",
    accountType: "GOLD",
    accountNumber: "250612125",
  },
  {
    account: "250703247 (GOLD)",
    balance: "$1,195.83",
    color: "from-yellow-500 to-orange-600",
    accountType: "GOLD",
    accountNumber: "250703247",
  },
  {
    account: "250901271 (BASIC)",
    balance: "$400.00",
    color: "from-blue-500 to-indigo-600",
    accountType: "BASIC",
    accountNumber: "250901271",
  },
  {
    account: "250909429 (ECN ACCOUNT)",
    balance: "$0.00",
    color: "from-purple-500 to-pink-600",
    accountType: "ECN",
    accountNumber: "250909429",
  },
  {
    account: "250814891 (BASIC)",
    balance: "$0.00",
    color: "from-blue-500 to-indigo-600",
    accountType: "BASIC",
    accountNumber: "250814891",
  },
];

const recentWithdrawals = [
  {
    id: "WD001",
    date: "Sep 8, 2025",
    method: "E-Wallet (USDT)",
    amount: "$10.00",
    account: "250612125",
    status: "Pending",
  },
  {
    id: "WD002",
    date: "Sep 5, 2025",
    method: "Bank Transfer",
    amount: "$500.00",
    account: "250905274",
    status: "Completed",
  },
  {
    id: "WD003",
    date: "Sep 3, 2025",
    method: "E-Wallet (Bitcoin)",
    amount: "$250.00",
    account: "250703247",
    status: "Failed",
  },
];

const eWalletTypes = [
  {
    id: "usdt",
    name: "USDT",
    description: "Tether USD",
    network: "TRC20/ERC20",
    fee: "2% + $1",
    processingTime: "1-2 hours",
  },
  {
    id: "tron",
    name: "TRON (TRX)",
    description: "Tron Network",
    network: "TRC20",
    fee: "1% + $0.50",
    processingTime: "30-60 minutes",
  },
  {
    id: "bitcoin",
    name: "Bitcoin (BTC)",
    description: "Bitcoin Network",
    network: "BTC",
    fee: "1.5% + $2",
    processingTime: "30-60 minutes",
  },
  {
    id: "ethereum",
    name: "Ethereum (ETH)",
    description: "Ethereum Network",
    network: "ERC20",
    fee: "2% + $3",
    processingTime: "15-30 minutes",
  },
];

export default function WithdrawalPage() {
  const [withdrawals, setWithdrawals] = useState(recentWithdrawals);
  const [selectedMethod, setSelectedMethod] = useState("");
  const [showEWalletOptions, setShowEWalletOptions] = useState(false);
  const [selectedWalletType, setSelectedWalletType] = useState("");
  const [formData, setFormData] = useState<WithdrawalForm>({
    account: "",
    amount: "",
    method: "",
  });

  const selectedBalance = availableBalances.find(
    (b) => b.account === formData.account
  );

  const handleInputChange = (field: keyof WithdrawalForm, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleMethodSelection = (method: string) => {
    setSelectedMethod(method);
    handleInputChange("method", method);
    if (method !== "E-Wallet") {
      setShowEWalletOptions(false);
      setSelectedWalletType("");
    }
  };

  const handleWalletTypeSelection = (walletType: string) => {
    setSelectedWalletType(walletType);
    handleInputChange("walletType", walletType);
    setShowEWalletOptions(false);
  };

  const resetForm = () => {
    setFormData({
      account: "",
      amount: "",
      method: "",
    });
    setSelectedMethod("");
    setSelectedWalletType("");
    setShowEWalletOptions(false);
  };

  const onSubmit = () => {
    if (!formData.account || !formData.amount || !formData.method) {
      alert("Please fill in all required fields");
      return;
    }

    if (formData.method === "E-Wallet" && !selectedWalletType) {
      alert("Please select a cryptocurrency");
      return;
    }

    const methodName =
      formData.method === "E-Wallet"
        ? `E-Wallet (${selectedWalletType})`
        : formData.method;

    const newWithdrawal = {
      id: `WD${String(withdrawals.length + 4).padStart(3, "0")}`,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      method: methodName,
      amount: `$${formData.amount}`,
      account: formData.account.split(" ")[0],
      status: "Pending",
    };

    setWithdrawals((prev) => [newWithdrawal, ...prev]);
    resetForm();
    alert("Withdrawal request submitted successfully!");
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Completed":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "Pending":
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case "Failed":
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "Pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Failed":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const totalBalance = availableBalances.reduce((sum, account) => {
    const amount = parseFloat(
      account.balance.replace("$", "").replace(",", "")
    );
    return sum + amount;
  }, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 p-8">
      <div className="max-w-7xl space-y-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-sky-300 to-blue-600 rounded-3xl shadow-2xl"
        >
          <div className="relative text-center py-16 px-8 ">
            <div className="flex items-center justify-center w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full">
              <TrendingDown className="w-10 h-10 text-white" />
            </div>

            <h1 className="text-3xl font-bold bg-white bg-clip-text text-transparent mb-2">
              Withdraw Funds
            </h1>
            <p className="text-white text-lg">
              Easily withdraw funds from your trading accounts
            </p>
          </div>
        </motion.div>

        {/* Total Balance Summary */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-3xl p-8 text-gray-600 shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-lg mb-2">
                Total Available Balance
              </p>
              <p className="text-4xl font-bold">
                $
                {totalBalance.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })}
              </p>
            </div>
            <div className="bg-white/20 rounded-full p-4">
              <DollarSign className="w-12 h-12 text-white" />
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Account Balances */}
          <div className="xl:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-400 px-8 py-6">
                <h3 className="text-2xl font-bold text-white">
                  Account Balances
                </h3>
              </div>
              <div className="p-6 space-y-4">
                {availableBalances.map((account) => (
                  <div
                    key={account.account}
                    className="group hover:scale-105 transition-all duration-300"
                  >
                    <div
                      className={`bg-gradient-to-r ${account.color} rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-white/80 text-sm mb-1">
                            {account.account.includes("BASIC") && "💼 BASIC"}
                            {account.account.includes("GOLD") && "✨ GOLD"}
                            {account.account.includes("ECN") && "⚡ ECN"}
                          </p>
                          <p className="font-mono text-lg font-semibold">
                            {account.account.split(" ")[0]}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-white/80 text-sm">Available</p>
                          <p className="text-2xl font-bold">
                            {account.balance}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Withdrawal Form */}
          <div className="xl:col-span-2">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-400 px-8 py-6">
                <h2 className="text-2xl font-bold text-white">
                  Submit Withdrawal Request
                </h2>
              </div>

              <div className="p-8">
                <div className="space-y-8">
                  {/* Account Selection */}
                  <div>
                    <label className="block text-xl font-semibold text-gray-800 mb-4">
                      Select Account
                    </label>
                    <select
                      value={formData.account}
                      onChange={(e) =>
                        handleInputChange("account", e.target.value)
                      }
                      className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg focus:border-indigo-500 focus:outline-none transition bg-gray-50"
                      required
                    >
                      <option value="">Choose your account</option>
                      {availableBalances.map((account) => (
                        <option key={account.account} value={account.account}>
                          {account.account} - Available: {account.balance}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Selected Account Details */}
                  {selectedBalance && (
                    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-200">
                      <h4 className="text-lg font-bold text-indigo-800 mb-3">
                        Selected Account Details
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-indigo-600 font-medium">
                            Account Number
                          </p>
                          <p className="font-mono text-lg font-bold text-gray-800">
                            {selectedBalance.accountNumber}
                          </p>
                        </div>
                        <div>
                          <p className="text-indigo-600 font-medium">
                            Account Type
                          </p>
                          <p className="text-lg font-bold text-gray-800">
                            {selectedBalance.accountType}
                          </p>
                        </div>
                        <div>
                          <p className="text-indigo-600 font-medium">
                            Available Balance
                          </p>
                          <p className="text-2xl font-bold text-green-600">
                            {selectedBalance.balance}
                          </p>
                        </div>
                        <div>
                          <p className="text-indigo-600 font-medium">Status</p>
                          <p className="text-lg font-bold text-green-600">
                            Active
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Amount */}
                  <div>
                    <label className="block text-xl font-semibold text-gray-800 mb-4">
                      Withdrawal Amount ($)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="1"
                      value={formData.amount}
                      onChange={(e) =>
                        handleInputChange("amount", e.target.value)
                      }
                      placeholder="Enter amount to withdraw"
                      className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg focus:border-indigo-500 focus:outline-none transition bg-gray-50"
                      required
                    />
                    <p className="text-gray-500 mt-2 text-lg">
                      Minimum withdrawal: $1.00
                    </p>
                  </div>

                  {/* Withdrawal Method */}
                  <div>
                    <label className="block text-xl font-semibold text-gray-800 mb-4">
                      Withdrawal Method
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Bank Transfer */}
                      <div
                        onClick={() => handleMethodSelection("Bank Transfer")}
                        className={`cursor-pointer p-6 rounded-2xl border-2 transition-all duration-300 ${
                          selectedMethod === "Bank Transfer"
                            ? "border-indigo-500 bg-indigo-50 shadow-lg scale-105"
                            : "border-gray-200 hover:border-indigo-300 hover:shadow-md"
                        }`}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <Building2 className="w-8 h-8 text-indigo-600" />
                          <h4 className="text-xl font-bold text-gray-800">
                            Bank Transfer
                          </h4>
                        </div>
                        <p className="text-gray-600 mb-2">
                          Direct bank transfer
                        </p>
                        <div className="space-y-1">
                          <p className="text-sm text-gray-500">
                            ⏱️ 1-3 business days
                          </p>
                          <p className="text-sm text-gray-500">
                            💸 Fee: $5 flat fee
                          </p>
                        </div>
                      </div>

                      {/* E-Wallet */}
                      <div
                        onClick={() => handleMethodSelection("E-Wallet")}
                        className={`cursor-pointer p-6 rounded-2xl border-2 transition-all duration-300 ${
                          selectedMethod === "E-Wallet"
                            ? "border-indigo-500 bg-indigo-50 shadow-lg scale-105"
                            : "border-gray-200 hover:border-indigo-300 hover:shadow-md"
                        }`}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <CreditCard className="w-8 h-8 text-purple-600" />
                          <h4 className="text-xl font-bold text-gray-800">
                            E-Wallet
                          </h4>
                        </div>
                        <p className="text-gray-600 mb-2">
                          Cryptocurrency withdrawal
                        </p>
                        <div className="space-y-1">
                          <p className="text-sm text-gray-500">
                            ⏱️ 15 minutes - 2 hours
                          </p>
                          <p className="text-sm text-gray-500">
                            💸 Fee: Varies by currency
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* E-Wallet Options */}
                  {selectedMethod === "E-Wallet" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <label className="block text-xl font-semibold text-gray-800">
                          Select Cryptocurrency
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setShowEWalletOptions(!showEWalletOptions)
                          }
                          className="flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-xl hover:bg-indigo-200 transition-colors"
                        >
                          <span>{selectedWalletType || "Choose Currency"}</span>
                          {showEWalletOptions ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                      {/* E-Wallet Dropdown with Animation */}
                      <div
                        className={`transition-all duration-300 ease-in-out overflow-hidden ${
                          showEWalletOptions
                            ? "max-h-96 opacity-100"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-2xl border-2 border-gray-200">
                          {eWalletTypes.map((wallet) => (
                            <div
                              key={wallet.id}
                              onClick={() =>
                                handleWalletTypeSelection(wallet.name)
                              }
                              className={`cursor-pointer p-4 rounded-xl border-2 transition-all duration-200 transform hover:scale-105 ${
                                selectedWalletType === wallet.name
                                  ? "border-purple-500 bg-purple-50 shadow-md"
                                  : "border-gray-200 bg-white hover:border-purple-300 hover:shadow-sm"
                              }`}
                            >
                              <div className="flex items-center gap-3 mb-2">
                                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">
                                    {wallet.name.slice(0, 2)}
                                  </span>
                                </div>
                                <h5 className="font-bold text-gray-800">
                                  {wallet.name}
                                </h5>
                              </div>
                              <p className="text-gray-600 text-sm mb-1">
                                {wallet.description}
                              </p>
                              <p className="text-xs text-gray-500 mb-1">
                                Network: {wallet.network}
                              </p>
                              <div className="flex justify-between text-xs text-gray-500">
                                <span>⏱️ {wallet.processingTime}</span>
                                <span>💸 {wallet.fee}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Wallet Address Input */}
                      {selectedWalletType && (
                        <div className="transition-all duration-500 ease-in-out">
                          <label className="block text-lg font-semibold text-gray-800 mb-3">
                            {selectedWalletType} Wallet Address
                          </label>
                          <input
                            type="text"
                            value={formData.walletAddress || ""}
                            onChange={(e) =>
                              handleInputChange("walletAddress", e.target.value)
                            }
                            placeholder={`Enter your ${selectedWalletType} wallet address`}
                            className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg focus:border-indigo-500 focus:outline-none transition bg-gray-50"
                            required
                          />
                          <p className="text-red-500 mt-2 text-sm font-medium">
                            ⚠️ Double-check your wallet address to avoid loss of
                            funds
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Bank Transfer Fields */}
                  {selectedMethod === "Bank Transfer" && (
                    <div className="space-y-6 transition-all duration-500 ease-in-out">
                      <h4 className="text-xl font-semibold text-gray-800">
                        Bank Account Details
                      </h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-lg font-semibold text-gray-800 mb-3">
                            Bank Name
                          </label>
                          <input
                            type="text"
                            value={formData.bankName || ""}
                            onChange={(e) =>
                              handleInputChange("bankName", e.target.value)
                            }
                            placeholder="Enter bank name"
                            className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg focus:border-indigo-500 focus:outline-none transition bg-gray-50"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-lg font-semibold text-gray-800 mb-3">
                            Account Holder Name
                          </label>
                          <input
                            type="text"
                            value={formData.accountHolderName || ""}
                            onChange={(e) =>
                              handleInputChange(
                                "accountHolderName",
                                e.target.value
                              )
                            }
                            placeholder="Enter account holder name"
                            className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg focus:border-indigo-500 focus:outline-none transition bg-gray-50"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-lg font-semibold text-gray-800 mb-3">
                            Account Number
                          </label>
                          <input
                            type="text"
                            value={formData.accountNumber || ""}
                            onChange={(e) =>
                              handleInputChange("accountNumber", e.target.value)
                            }
                            placeholder="Enter account number"
                            className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg focus:border-indigo-500 focus:outline-none transition bg-gray-50"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-lg font-semibold text-gray-800 mb-3">
                            IFSC Code
                          </label>
                          <input
                            type="text"
                            value={formData.ifscCode || ""}
                            onChange={(e) =>
                              handleInputChange("ifscCode", e.target.value)
                            }
                            placeholder="Enter IFSC code"
                            className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg focus:border-indigo-500 focus:outline-none transition bg-gray-50"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    onClick={onSubmit}
                    disabled={
                      !selectedMethod ||
                      (selectedMethod === "E-Wallet" && !selectedWalletType)
                    }
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-400 text-white py-5 rounded-2xl font-bold text-xl hover:from-blue-700 hover:to-blue-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    Submit Withdrawal Request
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Withdrawals */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="bg-white border-b border-gray-200 p-10">
            <h3 className="text-2xl font-bold text-black">
              Recent Withdrawals
            </h3>
          </div>

          <div className="p-8">
            {withdrawals.length === 0 ? (
              <div className="text-center py-16">
                <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                  <TrendingDown className="w-12 h-12 text-gray-400" />
                </div>
                <h4 className="text-xl font-semibold text-gray-600 mb-2">
                  No withdrawals yet
                </h4>
                <p className="text-gray-500">
                  Your withdrawal history will appear here once you make your
                  first request.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 bg-blue-50 border-gray-200">
                      <th className="text-left py-4 px-6  font-semibold text-blue-700">
                        Transaction ID
                      </th>
                      <th className="text-left py-4 px-6 font-semibold text-blue-700">
                        Date
                      </th>
                      <th className="text-left py-4 px-6 font-semibold text-blue-700">
                        Method
                      </th>
                      <th className="text-left py-4 px-6 font-semibold text-blue-700">
                        Amount
                      </th>
                      <th className="text-left py-4 px-6 font-semibold text-blue-700">
                        Account
                      </th>
                      <th className="text-left py-4 px-6 font-semibold text-blue-700">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {withdrawals.map((withdrawal) => (
                      <tr
                        key={withdrawal.id}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="py-6 px-6">
                          <span className="font-mono font-semibold text-indigo-600">
                            {withdrawal.id}
                          </span>
                        </td>
                        <td className="py-6 px-6 text-gray-700">
                          {withdrawal.date}
                        </td>
                        <td className="py-6 px-6">
                          <div className="flex items-center gap-2">
                            {withdrawal.method.includes("E-Wallet") ? (
                              <CreditCard className="w-4 h-4 text-purple-500" />
                            ) : (
                              <Building2 className="w-4 h-4 text-blue-500" />
                            )}
                            <span className="text-gray-700">
                              {withdrawal.method}
                            </span>
                          </div>
                        </td>
                        <td className="py-6 px-6">
                          <span className="font-bold text-green-600 text-lg">
                            {withdrawal.amount}
                          </span>
                        </td>
                        <td className="py-6 px-6">
                          <span className="font-mono text-gray-600">
                            {withdrawal.account}
                          </span>
                        </td>
                        <td className="py-6 px-6">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(withdrawal.status)}
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-semibold border ${getStatusColor(withdrawal.status)}`}
                            >
                              {withdrawal.status}
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
