"use client";
import { useState, useRef, useEffect } from "react";
import {
  X,
  ArrowRight,
  ArrowLeft,
  Wallet,
  CreditCard,
  DollarSign,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

type AccountTypeOption = {
  label: string;
  value: string;
};

const accountOptions: AccountTypeOption[] = [
  { label: "250905274 (BASIC)", value: "250905274" },
];

function AccountDropdown({
  options,
  selected,
  onSelect,
  placeholder = "Select an account",
}: {
  options: AccountTypeOption[];
  selected: AccountTypeOption | null;
  onSelect: (option: AccountTypeOption) => void;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 text-gray-800 text-left shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition"
      >
        {selected ? selected.label : placeholder}
      </button>
      {open && (
        <ul
          role="listbox"
          tabIndex={-1}
          className="absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-xl border border-gray-300 bg-white shadow-lg focus:outline-none"
        >
          {options.map((option) => (
            <li
              key={option.value}
              role="option"
              aria-selected={selected?.value === option.value}
              className={`cursor-pointer px-4 py-2 text-gray-700 hover:bg-indigo-100 ${
                selected?.value === option.value
                  ? "bg-indigo-100 font-semibold"
                  : ""
              }`}
              onClick={() => {
                onSelect(option);
                setOpen(false);
              }}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function WithdrawalModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const modalRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState(1);
  const [bankForm, setBankForm] = useState({
    bankName: "",
    holder: "",
    accountNumber: "",
    ifsc: "",
  });
  const [walletType, setWalletType] = useState<
    "Bitcoin" | "Ethereum" | "USDT" | null
  >(null);
  const [walletID, setWalletID] = useState("");
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  const [selectedAccount, setSelectedAccount] =
    useState<AccountTypeOption | null>(null);

  const accountDetails = {
    accountId: "250905274",
    accountType: "BASIC",
    availableBalance: 3485.39,
  };

  // Close modal on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        handleClose();
      }
    };
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const handleClose = () => {
    setStep(1);
    setBankForm({ bankName: "", holder: "", accountNumber: "", ifsc: "" });
    setWalletType(null);
    setWalletID("");
    setAlertMessage(null);
    setSelectedAccount(null);
    onClose();
  };

  const handleEwalletWithdrawal = () => {
    setAlertMessage(
      "❌ Cannot process withdrawal. You have open trades on this account. Please close all trades before withdrawing funds."
    );
  };
  const handleBack = () => setStep(1);

  const getCryptoIcon = (coin: string) => {
    const icons = {
      Bitcoin: "₿",
      Ethereum: "Ξ",
      USDT: "₮",
    };
    return icons[coin as keyof typeof icons] || "₿";
  };

  const getCryptoColor = (coin: string) => {
    const colors = {
      Bitcoin: "from-orange-400 to-orange-600",
      Ethereum: "from-blue-400 to-blue-600",
      USDT: "from-green-400 to-green-600",
    };
    return (
      colors[coin as keyof typeof colors] || "from-orange-400 to-orange-600"
    );
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-lg p-4">
      <div
        ref={modalRef}
        className="bg-gradient-to-br from-slate-50 via-white to-blue-50/50 rounded-3xl shadow-2xl border border-white/20 w-full max-w-lg relative overflow-hidden max-h-[90vh] overflow-y-auto"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,250,252,0.95) 50%, rgba(239,246,255,0.95) 100%)",
        }}
      >
        {/* Animated Background Elements */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-gradient-to-br from-indigo-200/30 to-pink-200/30 rounded-full blur-2xl animate-pulse delay-1000"></div>

        {/* Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gray-200 to-gray-300">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-700 ease-out"
            style={{ width: `${(step / 6) * 100}%` }}
          ></div>
        </div>

        <div className="p-8 relative">
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute right-4 top-4 text-gray-400 hover:text-gray-700 hover:bg-gray-100 p-2 rounded-full transition-all duration-200 hover:scale-110"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Step 1: Select Account */}
          {step === 1 && (
            <div className="space-y-6 animate-in slide-in-from-right-5 duration-500">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <DollarSign className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                  Withdraw Funds
                </h2>
                <p className="text-gray-500 mt-2">
                  Select your account to continue
                </p>
              </div>

              <div className="space-y-3">
                <label className="block text-sm font-semibold text-gray-700">
                  Select Account
                </label>
                <AccountDropdown
                  options={accountOptions}
                  selected={selectedAccount}
                  onSelect={setSelectedAccount}
                />
              </div>

              <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-5 shadow-sm">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100/50 to-indigo-100/50 rounded-full -translate-y-16 translate-x-16 blur-2xl"></div>
                <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-blue-600" />
                  Account Details
                </h3>
                <div className="bg-white/70 backdrop-blur-sm p-4 rounded-xl border border-white/50 space-y-2 text-sm relative">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Account ID:</span>
                    <span className="font-mono text-gray-800">
                      {accountDetails.accountId}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Account Type:</span>
                    <span className="font-semibold text-blue-600">
                      {accountDetails.accountType}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Available Balance:</span>
                    <span className="font-bold text-green-600 text-lg">
                      ${accountDetails.availableBalance}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2 mt-3 text-xs text-blue-600 bg-blue-50 p-2 rounded-lg border border-blue-200">
                  <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>
                    Note: Withdrawals are only allowed if there are no open
                    trades on the account.
                  </span>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  onClick={() => setStep(2)}
                  className="group px-8 py-3 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2"
                  disabled={!selectedAccount}
                >
                  Continue
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          )}
          {/* Step 2: Choose Method */}
          {step === 2 && (
            <div className="space-y-6 animate-in slide-in-from-right-5 duration-500">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-800">
                  Choose Withdrawal Method
                </h2>
                <p className="text-gray-500 mt-1">
                  Select your preferred payment method
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setStep(3)}
                  className="group relative overflow-hidden p-6 border-2 border-gray-200 rounded-2xl shadow-sm hover:shadow-lg hover:border-indigo-300 transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-white to-blue-50/50"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative">
                    <CreditCard className="h-10 w-10 text-indigo-600 mx-auto mb-3 group-hover:scale-110 transition-transform duration-200" />
                    <h3 className="font-semibold text-gray-800">
                      Bank Account
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      Direct bank transfer
                    </p>
                  </div>
                </button>

                <button
                  onClick={() => setStep(4)}
                  className="group relative overflow-hidden p-6 border-2 border-gray-200 rounded-2xl shadow-sm hover:shadow-lg hover:border-purple-300 transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-white to-purple-50/50"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative">
                    <Wallet className="h-10 w-10 text-purple-600 mx-auto mb-3 group-hover:scale-110 transition-transform duration-200" />
                    <h3 className="font-semibold text-gray-800">E-Wallet</h3>
                    <p className="text-xs text-gray-500 mt-1">
                      Cryptocurrency wallet
                    </p>
                  </div>
                </button>
              </div>

              <div className="flex justify-start pt-4">
                <button
                  onClick={handleBack}
                  className="group px-6 py-3 rounded-2xl text-gray-600 border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 flex items-center gap-2"
                >
                  <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                  Back
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Bank Account Form */}
          {step === 3 && (
            <div className="space-y-6 animate-in slide-in-from-right-5 duration-500">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                  <CreditCard className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Bank Account Details
                </h2>
                <p className="text-gray-500">Enter your bank information</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Bank Name
                  </label>
                  <input
                    value={bankForm.bankName}
                    onChange={(e) =>
                      setBankForm({ ...bankForm, bankName: e.target.value })
                    }
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200 bg-white/80"
                    placeholder="Enter bank name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Account Holder Name
                  </label>
                  <input
                    value={bankForm.holder}
                    onChange={(e) =>
                      setBankForm({ ...bankForm, holder: e.target.value })
                    }
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200 bg-white/80"
                    placeholder="Enter account holder name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Account Number
                  </label>
                  <input
                    value={bankForm.accountNumber}
                    onChange={(e) =>
                      setBankForm({
                        ...bankForm,
                        accountNumber: e.target.value,
                      })
                    }
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200 bg-white/80"
                    placeholder="Enter account number"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    IFSC Code
                  </label>
                  <input
                    value={bankForm.ifsc}
                    onChange={(e) =>
                      setBankForm({ ...bankForm, ifsc: e.target.value })
                    }
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200 bg-white/80"
                    placeholder="Enter IFSC code"
                  />
                </div>
              </div>

              <button
                disabled={
                  !bankForm.bankName ||
                  !bankForm.holder ||
                  !bankForm.accountNumber ||
                  !bankForm.ifsc
                }
                onClick={() => setStep(5)}
                className="w-full px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:hover:translate-y-0 flex items-center justify-center gap-2"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Step 4: E-Wallet Choose */}
          {step === 4 && (
            <div className="space-y-6 animate-in slide-in-from-right-5 duration-500">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                  <Wallet className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Select Cryptocurrency
                </h2>
                <p className="text-gray-500">
                  Choose your preferred cryptocurrency
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {["Bitcoin", "Ethereum", "USDT"].map((coin) => (
                  <button
                    key={coin}
                    onClick={() => setWalletType(coin as any)}
                    className={`group relative overflow-hidden p-4 border-2 rounded-2xl transition-all duration-300 hover:-translate-y-0.5 ${
                      walletType === coin
                        ? "bg-gradient-to-r " +
                          getCryptoColor(coin) +
                          " text-white border-transparent shadow-lg"
                        : "border-gray-200 hover:border-gray-300 bg-white/80 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl font-bold ${
                          walletType === coin
                            ? "bg-white/20"
                            : "bg-gradient-to-r " +
                              getCryptoColor(coin) +
                              " text-white"
                        }`}
                      >
                        {getCryptoIcon(coin)}
                      </div>
                      <div className="text-left">
                        <h3
                          className={`font-semibold ${walletType === coin ? "text-white" : "text-gray-800"}`}
                        >
                          {coin}
                        </h3>
                        <p
                          className={`text-sm ${walletType === coin ? "text-white/80" : "text-gray-500"}`}
                        >
                          {coin === "Bitcoin" && "BTC Network"}
                          {coin === "Ethereum" && "ETH Network"}
                          {coin === "USDT" && "Tether USD"}
                        </p>
                      </div>
                      {walletType === coin && (
                        <CheckCircle className="h-6 w-6 text-white ml-auto" />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              <button
                disabled={!walletType}
                onClick={() => setStep(6)}
                className="w-full px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:hover:translate-y-0 flex items-center justify-center gap-2"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Step 5: Bank Withdrawal Final */}
          {step === 5 && (
            <div className="space-y-6 animate-in slide-in-from-right-5 duration-500">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-800">
                  Withdrawal Amount
                </h2>
                <p className="text-gray-500">
                  Enter the amount you want to withdraw
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Amount (USD)
                  </label>
                  <input
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200 bg-white/80"
                    placeholder="0.00"
                  />
                </div>
                <div className="flex justify-between text-sm text-gray-600 bg-gray-50 p-3 rounded-xl">
                  <span>
                    Minimum withdrawal:{" "}
                    <span className="font-semibold text-gray-800">$1</span>
                  </span>
                  <span>
                    Available:{" "}
                    <span className="font-semibold text-green-600">
                      ${accountDetails.availableBalance}
                    </span>
                  </span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 p-4 rounded-2xl">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div className="text-sm text-green-800">
                    <p className="font-semibold">Processing Information</p>
                    <p>
                      Withdrawals are processed within 1-3 business days. Bank
                      transfers may take additional time.
                    </p>
                  </div>
                </div>
              </div>

              {alertMessage && (
                <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 p-4 rounded-2xl">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                    <div className="text-sm text-red-800">{alertMessage}</div>
                  </div>
                </div>
              )}

              <button className="w-full px-6 py-4 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 text-lg">
                Request Withdrawal
              </button>
            </div>
          )}

          {/* Step 6: E-Wallet Final */}
          {step === 6 && (
            <div className="space-y-6 animate-in slide-in-from-right-5 duration-500">
              <div className="text-center">
                <div
                  className={`w-12 h-12 mx-auto mb-3 bg-gradient-to-r ${getCryptoColor(walletType || "Bitcoin")} rounded-xl flex items-center justify-center text-white text-xl font-bold`}
                >
                  {getCryptoIcon(walletType || "Bitcoin")}
                </div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {walletType} Withdrawal
                </h2>
                <p className="text-gray-500">
                  Complete your cryptocurrency withdrawal
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-5">
                <h3 className="font-bold text-gray-800 mb-3">From Account</h3>
                <div className="bg-white/70 backdrop-blur-sm p-4 rounded-xl border border-white/50 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Account ID:</span>
                    <span className="font-mono text-gray-800">
                      {accountDetails.accountId}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Account Type:</span>
                    <span className="font-semibold text-blue-600">
                      {accountDetails.accountType}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Available Balance:</span>
                    <span className="font-bold text-green-600">
                      ${accountDetails.availableBalance}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Wallet ID/Address
                  </label>
                  <input
                    value={walletID}
                    onChange={(e) => setWalletID(e.target.value)}
                    placeholder="Enter your wallet address"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 font-mono text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200 bg-white/80"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Withdrawal Amount (USD)
                  </label>
                  <input
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200 bg-white/80"
                    placeholder="0.00"
                  />
                </div>

                <div className="flex justify-between text-sm text-gray-600 bg-gray-50 p-3 rounded-xl">
                  <span>
                    Minimum withdrawal:{" "}
                    <span className="font-semibold text-gray-800">$1</span>
                  </span>
                  <span>
                    Available:{" "}
                    <span className="font-semibold text-green-600">
                      ${accountDetails.availableBalance}
                    </span>
                  </span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 p-4 rounded-2xl">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div className="text-sm text-green-800">
                    <p className="font-semibold">Processing Information</p>
                    <p>
                      Withdrawals are processed within 1-3 business days. Bank
                      transfers may take additional time.
                    </p>
                  </div>
                </div>
              </div>

              {alertMessage && (
                <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 p-4 rounded-2xl animate-pulse">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                    <div className="text-sm text-red-800">{alertMessage}</div>
                  </div>
                </div>
              )}

              <button
                disabled={!walletType || !walletID}
                onClick={handleEwalletWithdrawal}
                className={`w-full px-6 py-4 rounded-2xl bg-gradient-to-r ${getCryptoColor(walletType || "Bitcoin")} text-white font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:hover:translate-y-0 text-lg`}
              >
                Request {walletType} Withdrawal
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
