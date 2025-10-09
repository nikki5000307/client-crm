"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  BanknoteArrowDownIcon,
} from "lucide-react";

interface Account {
  account: string;
  balance: string;
  color: string;
  accountType: string;
  accountNumber: string;
}

type WithdrawalForm = {
  account: string;
  amount: string;
  method: string;
  bankName?: string;
  accountHolderName?: string;
  accountNumber?: string;
  ifscCode?: string;
  walletType?: string;
  walletAddress?: string;
};

type Withdrawal = {
  id: string;
  dateInitiated: string;
  processedDate: string;
  initiatedtime: string;
  processedtime: string;
  method: string;
  amount: string;
  account: string;
  accounttype: string;
  status: string;
  timetaken: string;
  daysTaken?: string;
};

const recentWithdrawalstable: Withdrawal[] = [
  {
    id: "WD001",
    dateInitiated: "Sep 8, 2025",
    initiatedtime: "4:32 PM",
    processedtime: "",
    processedDate: "",
    method: "E-Wallet (USDT)",
    amount: "$10.00",
    account: "250612125",
    accounttype: "(Gold)",
    status: "Pending",
    timetaken: "-",
  },
  {
    id: "WD002",
    dateInitiated: "Sep 5, 2025",
    initiatedtime: "10:15 AM",
    processedtime: "10:16 AM",
    processedDate: "Sep 5, 2025",

    method: "Bank Transfer",
    amount: "$500.00",
    account: "250905274",
    accounttype: "(ECN)",
    status: "Completed",
    timetaken: "00:01:05",
    daysTaken: "0 Days",
  },
];

const availableBalances: Account[] = [
  {
    account: "250905274",
    balance: "$3,893.62",
    color: "from-blue-300 to-indigo-500",
    accountType: "BASIC",
    accountNumber: "250905274",
  },
  {
    account: "250612125",
    balance: "$1,728.50",
    color: "from-yellow-200 to-orange-400",
    accountType: "GOLD",
    accountNumber: "250612125",
  },
  {
    account: "250703247",
    balance: "$1,195.83",
    color: "from-green-300 to-emerald-500",
    accountType: "PREMIUM",
    accountNumber: "250703247",
  },
  {
    account: "250901271",
    balance: "$400.00",
    color: "from-purple-300 to-indigo-500",
    accountType: "ELITE",
    accountNumber: "250901271",
  },
  {
    account: "250909429",
    balance: "$0.00",
    color: "from-purple-300 to-pink-500",
    accountType: "ECN",
    accountNumber: "250909429",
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
  const [withdrawals, setWithdrawals] = useState(recentWithdrawalstable);
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
  const [formData, setFormData] = useState<WithdrawalForm>({
    account: "",
    amount: "",
    method: "",
  });
  const [selectedMethod, setSelectedMethod] = useState("");
  const [showEWalletOptions, setShowEWalletOptions] = useState(false);
  const [selectedWalletType, setSelectedWalletType] = useState("");

  const now = new Date();
  const dateInitiated = now.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const handleCardClick = (account: Account) => {
    setSelectedAccount(account);
    setFormData((prev) => ({ ...prev, account: account.account }));
  };

  const handleMethodClick = (method: string) => {
    setSelectedMethod(method);
    setFormData((prev) => ({ ...prev, method }));
    if (method !== "E-Wallet") {
      setShowEWalletOptions(false);
      setSelectedWalletType("");
    }
  };

  const handleInputChange = (field: keyof WithdrawalForm, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleWalletTypeSelection = (walletType: string) => {
    setSelectedWalletType(walletType);
    handleInputChange("walletType", walletType);
    setShowEWalletOptions(false);
  };

  const resetForm = () => {
    setFormData({ account: "", amount: "", method: "" });
    setSelectedMethod("");
    setSelectedWalletType("");
    setShowEWalletOptions(false);
    setSelectedAccount(null);
  };

  const onSubmit = () => {
    if (!formData.account || !formData.amount || !formData.method) {
      alert("Fill all fields and select method");
      return;
    }
    const selectedBalance = availableBalances.find(
      (b) => b.account === formData.account
    );
    const methodName =
      formData.method === "E-Wallet"
        ? `E-Wallet (${selectedWalletType})`
        : formData.method;

    const newWithdrawal: Withdrawal = {
      id: `WD${String(withdrawals.length + 4).padStart(3, "0")}`,
      dateInitiated,
      initiatedtime: "",
      processedtime: "",
      processedDate: "",
      method: methodName,
      amount: `$${formData.amount}`,
      account: formData.account.split(" ")[0],
      accounttype: selectedBalance?.accountType || "",
      status: "Pending",
      timetaken: "",
      daysTaken: "",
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
    <div className="min-h-screen relative bg-white">
      <img
        src="/background.svg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none"
      />
      <div className="relative z-10 max-w-7xl mx-auto p-8 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-r from-blue-600 via-sky-300 to-blue-600 rounded-3xl shadow-2xl"
        >
          <div className="relative text-center py-8 px-8">
            <div className="flex items-center justify-center w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full">
              <TrendingDown className="w-10 h-10 text-gray-800" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Withdraw Funds
            </h1>
            <p className="text-white text-lg">
              Withdraw from any of your trading accounts.
            </p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-3xl p-8 text-gray-600 shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-700 font-semibold text-lg mb-2">
                Total Available Balance
              </p>
              <p className="text-4xl font-bold text-gray-700">
                ${totalBalance.toLocaleString("en-US")}
              </p>
            </div>
            <div className="bg-gray-100 bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full p-4">
              <DollarSign className="w-12 h-12 text-" />
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap gap-6 mb-6"
        >
          {availableBalances.map((account) => (
            <button
              key={account.account}
              onClick={() => handleCardClick(account)}
              className={`min-w-[220px] rounded-2xl p-6 shadow-lg bg-gradient-to-r ${account.color}
        border border-gray-300 transition-all duration-300 hover:scale-105 focus:outline-none
        ${selectedAccount?.account === account.account ? "ring-4 ring-indigo-300 scale-105" : ""}
      `}
              type="button"
            >
              <div>
                <p
                  className={`text-sm mb-1 ${
                    account.accountType === "BASIC"
                      ? "text-black"
                      : account.accountType === "GOLD"
                        ? "text-black"
                        : account.accountType === "ECN"
                          ? "text-black"
                          : account.accountType === "ELITE"
                            ? "text-black"
                            : account.accountType === "PREMIUM"
                              ? "text-black"
                              : "text-gray-500"
                  }`}
                >
                  {account.accountType === "BASIC" && "💼 BASIC"}
                  {account.accountType === "GOLD" && "✨ GOLD"}
                  {account.accountType === "ECN" && "⚡ ECN"}
                  {account.accountType === "ELITE" && "✨ ELITE"}
                  {account.accountType === "PREMIUM" && "⚡ PREMIUM"}
                </p>
                <p className="font-mono text-lg font-semibold text-gray-700">
                  {account.account}
                </p>
              </div>
              <div className="text-right">
                <p className="text-black text-sm">Available</p>
                <p className="text-2xl font-bold text-white">
                  {account.balance}
                </p>
              </div>
            </button>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-3xl p-8 shadow-2xl"
        >
          <div className="space-y-7">
            <div>
              <label className="block text-xl font-semibold text-gray-800 mb-4">
                Withdrawal Amount ($)
              </label>
              <input
                type="number"
                min="1"
                value={formData.amount}
                onChange={(e) => handleInputChange("amount", e.target.value)}
                placeholder="Enter amount to withdraw"
                className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg focus:border-indigo-300 focus:outline-none transition bg-gray-50 text-gray-800"
                required
              />
              <p className="text-gray-500 mt-2 text-lg">
                Minimum withdrawal: $1.00
              </p>
            </div>
            <div className="flex flex-wrap gap-6">
              {["Bank Transfer", "E-Wallet"].map((method) => (
                <button
                  key={method}
                  onClick={() => handleMethodClick(method)}
                  type="button"
                  className={`flex-1 px-6 py-4 rounded-2xl ${
                    method === "Bank Transfer"
                      ? " text-black bg-gradient-to-r from-indigo-300 via-blue-500 to-indigo-300 border border-indigo-100"
                      : "bg-gradient-to-r from-purple-300 via-indigo-400 to-purple-300 border border-purple-100"
                  } text-black font-bold shadow-md transition-all duration-300
                    ${selectedMethod === method ? "scale-105 ring-2 ring-indigo-200" : "opacity-70 hover:opacity-100"}`}
                >
                  {method === "Bank Transfer" ? (
                    <Building2 className="w-6 h-6 inline mr-2 text-indigo-600" />
                  ) : (
                    <CreditCard className="w-6 h-6 inline mr-2 text-purple-600" />
                  )}
                  {method}
                  <div className="mt-2 text-sm text-white font-normal">
                    {method === "Bank Transfer" ? (
                      <>
                        ⏱️ 1-3 business days
                        <br />
                        💸{" "}
                        <span className="font-bold text-white">
                          $5 flat fee
                        </span>
                      </>
                    ) : (
                      <>
                        ⏱️ 15 minutes - 2 hours
                        <br />
                        💸{" "}
                        <span className="font-bold text-white">
                          Varies by currency
                        </span>
                      </>
                    )}
                  </div>
                </button>
              ))}
            </div>
            <AnimatePresence>
              {selectedMethod && (
                <motion.div
                  key={selectedMethod + "details"}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8"
                >
                  {selectedAccount && (
                    <div className="bg-gradient-to-r from-indigo-50 via-gray-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-100 mb-4">
                      <h4 className="text-lg font-bold text-indigo-800 mb-3">
                        Selected Details
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-indigo-600 font-medium">
                            Account Number
                          </p>
                          <p className="font-mono text-lg font-bold text-gray-800">
                            {selectedAccount.accountNumber}
                          </p>
                        </div>
                        <div>
                          <p className="text-indigo-600 font-medium">
                            Account Type
                          </p>
                          <p className="text-lg font-bold text-gray-800">
                            {selectedAccount.accountType}
                          </p>
                        </div>
                        <div>
                          <p className="text-indigo-600 font-medium">
                            Withdrawal Amount
                          </p>
                          <p className="text-2xl font-bold text-green-600">
                            ${formData.amount}
                          </p>
                        </div>
                        <div>
                          <p className="text-indigo-600 font-medium">Method</p>
                          <p className="text-lg font-bold text-gray-800">
                            {selectedMethod === "E-Wallet"
                              ? `E-Wallet${selectedWalletType ? ` (${selectedWalletType})` : ""}`
                              : selectedMethod}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                  {selectedMethod === "Bank Transfer" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.5 }}
                      className="space-y-6"
                    >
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
                          className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg focus:border-indigo-300 focus:outline-none transition bg-gray-50 text-gray-800"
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
                          className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg focus:border-indigo-300 focus:outline-none transition bg-gray-50 text-gray-800"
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
                          className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg focus:border-indigo-300 focus:outline-none transition bg-gray-50 text-gray-800"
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
                          className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg focus:border-indigo-300 focus:outline-none transition bg-gray-50 text-gray-800"
                          required
                        />
                      </div>
                    </motion.div>
                  )}
                  {selectedMethod === "E-Wallet" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.5 }}
                      className="space-y-6"
                    >
                      <div className="flex items-center justify-between">
                        <label className="block text-xl font-semibold text-gray-800">
                          Select Cryptocurrency
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setShowEWalletOptions(!showEWalletOptions)
                          }
                          className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-xl hover:bg-indigo-100 transition-colors"
                        >
                          <span>{selectedWalletType || "Choose Currency"}</span>
                          {showEWalletOptions ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      <div
                        className={`transition-all duration-300 ease-in-out overflow-hidden ${
                          showEWalletOptions
                            ? "max-h-96 opacity-100"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-2xl border-2 border-gray-200">
                          {eWalletTypes.map((wallet) => (
                            <div
                              key={wallet.id}
                              onClick={() =>
                                handleWalletTypeSelection(wallet.name)
                              }
                              className={`cursor-pointer p-4 rounded-xl border-2 transition-all duration-200 transform hover:scale-105 
                                ${
                                  selectedWalletType === wallet.name
                                    ? "border-purple-400 bg-purple-50 shadow-md"
                                    : "border-gray-200 bg-white hover:border-purple-200 hover:shadow-sm"
                                }`}
                            >
                              <div className="flex items-center gap-3 mb-2">
                                <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-300 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">
                                    {wallet.name.slice(0, 2)}
                                  </span>
                                </div>
                                <h5 className="font-bold text-gray-700">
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
                            className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg focus:border-purple-300 focus:outline-none transition bg-gray-50 text-gray-800"
                            required
                          />
                        </div>
                      )}
                    </motion.div>
                  )}
                  <button
                    onClick={onSubmit}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-6 rounded-2xl text-lg transition-all duration-300 shadow-lg"
                  >
                    Submit Withdrawal
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="bg-white px-8 py-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl shadow-sm bg-gradient-to-r from-blue-700 to-blue-500">
                <BanknoteArrowDownIcon className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-blue-700">
                Recent Withdrawals
              </h2>
            </div>
          </div>
          <div className="p-3 overflow-x-auto">
            <table className="min-w-full text-left text-gray-700 ">
              <thead className="bg-blue-50 text-blue-700">
                <tr>
                  <th className="px-4 py-5 font-semibold">Account</th>
                  <th className="px-6 py-5 font-semibold">Type</th>
                  <th className="px-6 py-5 font-semibold">Method</th>

                  <th className="px-6 py-5 font-semibold">Amount</th>
                  <th className="px-6 py-5 font-semibold">Date Initiated</th>
                  <th className="px-6 py-5 font-semibold">Processed Date</th>
                  <th className="px-6 py-5 font-semibold">Time Taken</th>
                  <th className="px-6 py-5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {withdrawals.map((wd) => (
                  <tr key={wd.id} className="border-b border-gray-200">
                    <td className="px-4 py-4 font-mono">{wd.account}</td>
                    <td className="px-6 py-4">{wd.accounttype}</td>
                    <td className="px-6 py-4">{wd.method}</td>

                    <td className="px-6 py-4 font-semibold">{wd.amount}</td>
                    <td className="px-6 py-4">
                      <p className="font-semibold"> {wd.dateInitiated}</p>
                      <p className="text-sm">{wd.initiatedtime}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-semibold">
                        {" "}
                        {wd.processedDate || "-"}
                      </p>
                      <p className="text-sm">{wd.processedtime}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div>{wd.timetaken}</div>
                      {wd.daysTaken && (
                        <div className="text-xs text-gray-500 mt-1">
                          {wd.daysTaken}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                          wd.status
                        )}`}
                      >
                        {getStatusIcon(wd.status)} {wd.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
