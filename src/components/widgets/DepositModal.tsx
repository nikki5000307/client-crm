"use client";

import { useState, useEffect, useRef } from "react";
import {
  X,
  Copy,
  ChevronLeft,
  CreditCard,
  Building2,
  CheckCircle,
} from "lucide-react";

type AccountTypeOption = {
  label: string;
  value: string;
};
type AccountTypeProps = {
  options: AccountTypeOption[];
  selected: AccountTypeOption | null;
  onSelect: (option: AccountTypeOption) => void;
  placeholder?: string;
};
const AccountTypeOption = [
  { label: "250901271 (BASIC)", value: "250901271" },
  { label: "250901272 (PREMIUM)", value: "250901272" },
];
function AccountDropdown({
  options,
  selected,
  onSelect,
  placeholder = "Select an option",
}: AccountTypeProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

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
        onClick={() => setOpen(!open)}
        className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg text-left focus:border-purple-500 focus:outline-none"
      >
        {selected ? selected.label : placeholder}
      </button>
      {open && (
        <ul className="absolute w-full bg-white border-2 border-gray-300 rounded-2xl mt-1 max-h-60 overflow-y-auto z-10">
          {options.map((option) => (
            <li
              key={option.value}
              className="px-6 py-3 cursor-pointer hover:bg-purple-50"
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

export default function DepositModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const modalContentRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState<
    "method" | "bankSelect" | "bankDetails" | "walletSelect" | "walletDetails"
  >("method");
  const [selectedBank, setSelectedBank] = useState<any>(null);
  const [selectedWallet, setSelectedWallet] = useState<any>(null);
  const [selectedAccount, setSelectedAccount] =
    useState<AccountTypeOption | null>(null);

  const bankAccounts = [
    {
      accountHolderName: "Shayam",
      accountNumber: "345210876167",
      bankName: "Bank Of Baroda",
      ifsc_swift: "BOB000357884",
      qrCode: "../assets/qr-code-sample.png",
      paymentLink: "https://rrugurukul.click/?i=1",
      active: true,
    },
    {
      accountHolderName: "Vishal Kumar Mandal",
      accountNumber: "12345655432",
      bankName: "State Bank Of India",
      ifsc_swift: "SBIN000234884",
      qrCode: "../../assets/qr-code-sample.png",
      paymentLink: "https://rrugurukul.click/?i=1",
      active: true,
    },
    {
      accountHolderName: "Ram Mohan Roy",
      accountNumber: "32456789",
      bankName: "State Bank Of India",
      ifsc_swift: "SBIN000234884",
      qrCode: "../../assets/qr-code-sample.png",
      paymentLink: "https://payment.page/demo/",
      active: true,
    },
  ];

  const wallets = [
    {
      walletName: "Bitcoin",
      walletAddress: "wertyui9876543234tyhy6ygy6yhy",
      qrCode: "../assets/qr-code-sample.png",
      paymentLink: "https://payment.page/demo/",
      active: true,
    },
    {
      walletName: "USDT (TRC20)",
      walletAddress: "123456345678RDTFYHNJMK56TYHIUJ",
      qrCode: "../assets/qr-code-sample.png",
      paymentLink: "https://payment.page/demo/",
      active: true,
    },
  ];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        modalContentRef.current &&
        !modalContentRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setStep("method");
      setSelectedBank(null);
      setSelectedWallet(null);
      setSelectedAccount(null);
    }
  }, [open]);

  const handleFormSubmit = (data: any) => {
    alert("Deposit request submitted successfully!");
    setStep("method");
    setSelectedBank(null);
    setSelectedWallet(null);
    setSelectedAccount(null);
    onClose();
  };

  const goBack = () => {
    if (step === "bankDetails") {
      setStep("bankSelect");
      setSelectedBank(null);
    } else if (step === "walletDetails") {
      setStep("walletSelect");
      setSelectedWallet(null);
    } else if (step === "bankSelect" || step === "walletSelect") {
      setStep("method");
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto relative"
        ref={modalContentRef}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white rounded-t-3xl border-b border-gray-200 px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {step !== "method" && (
              <button
                onClick={goBack}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
                aria-label="Go back"
              >
                <ChevronLeft size={28} />
              </button>
            )}
            <h1 className="text-3xl font-bold text-gray-900">
              {step === "method"
                ? "Select Payment Method"
                : step === "bankSelect"
                  ? "Select Bank Account"
                  : step === "bankDetails"
                    ? "Deposit Funds"
                    : step === "walletSelect"
                      ? "Select Wallet"
                      : "Deposit Funds"}
            </h1>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors p-2"
            aria-label="Close modal"
          >
            <X size={28} />
          </button>
        </div>

        <div className="p-8">
          {step === "method" && (
            <div className="space-y-8">
              <div className="text-center">
                <p className="text-xl text-gray-600 mb-12">
                  Choose your preferred deposit method to get started
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div
                  onClick={() => setStep("bankSelect")}
                  className="group cursor-pointer transform hover:scale-105 transition-all duration-300"
                >
                  <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl p-10 text-white shadow-xl hover:shadow-2xl transition-all duration-300">
                    <div className="flex items-center justify-center mb-6">
                      <Building2 size={64} className="text-white/90" />
                    </div>
                    <h3 className="text-3xl font-bold mb-4 text-center">
                      Bank Transfer
                    </h3>
                    <p className="text-xl text-center text-blue-100 leading-relaxed">
                      Secure direct bank transfer with instant processing and
                      low fees
                    </p>
                    <div className="mt-8 text-center">
                      <span className="inline-block bg-white/20 rounded-full px-6 py-2 text-lg font-semibold">
                        1-3 Business Days
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => setStep("walletSelect")}
                  className="group cursor-pointer transform hover:scale-105 transition-all duration-300"
                >
                  <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-3xl p-10 text-white shadow-xl hover:shadow-2xl transition-all duration-300">
                    <div className="flex items-center justify-center mb-6">
                      <CreditCard size={64} className="text-white/90" />
                    </div>
                    <h3 className="text-3xl font-bold mb-4 text-center">
                      E-Wallet
                    </h3>
                    <p className="text-xl text-center text-purple-100 leading-relaxed">
                      Fast and secure crypto wallet deposits with instant
                      confirmation
                    </p>
                    <div className="mt-8 text-center">
                      <span className="inline-block bg-white/20 rounded-full px-6 py-2 text-lg font-semibold">
                        Instant Transfer
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === "bankSelect" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {bankAccounts.map((bank) => (
                  <div
                    key={bank.accountNumber}
                    onClick={() => {
                      setSelectedBank(bank);
                      setStep("bankDetails");
                    }}
                    className="cursor-pointer transform hover:scale-105 transition-all duration-300 group"
                  >
                    <div className="bg-white border-2 border-gray-200 hover:border-indigo-500 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                            <Building2 className="w-6 h-6 text-indigo-600" />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-gray-900">
                              {bank.bankName}
                            </h3>
                            <p className="text-sm text-gray-500">
                              Bank Account
                            </p>
                          </div>
                        </div>
                        {bank.active && (
                          <CheckCircle className="w-6 h-6 text-green-500" />
                        )}
                      </div>

                      <div className="space-y-3">
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">
                            Account Holder
                          </p>
                          <p className="text-sm font-medium text-gray-900">
                            {bank.accountHolderName}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">
                            Account Number
                          </p>
                          <p className="text-sm font-mono text-gray-900">
                            ****{bank.accountNumber.slice(-4)}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">
                            IFSC Code
                          </p>
                          <p className="text-sm font-mono text-gray-900">
                            {bank.ifsc_swift}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                            bank.active
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {bank.active ? "Active" : "Inactive"}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === "bankDetails" && selectedBank && (
            <BankDetailsSection
              selectedBank={selectedBank}
              onSubmit={handleFormSubmit}
              selectedAccount={selectedAccount}
              setSelectedAccount={setSelectedAccount}
            />
          )}

          {step === "walletSelect" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {wallets.map((wallet) => (
                  <div
                    key={wallet.walletName}
                    onClick={() => {
                      setSelectedWallet(wallet);
                      setStep("walletDetails");
                    }}
                    className="cursor-pointer transform hover:scale-105 transition-all duration-300"
                  >
                    <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300 min-h-[200px]">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-2xl font-bold">
                          {wallet.walletName}
                        </h3>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            wallet.active
                              ? "bg-green-500 text-white"
                              : "bg-red-500 text-white"
                          }`}
                        >
                          {wallet.active ? "Active" : "Inactive"}
                        </span>
                      </div>
                      <div className="text-purple-100 text-lg">
                        Digital wallet for secure crypto transactions
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === "walletDetails" && selectedWallet && (
            <WalletDetailsSection
              selectedWallet={selectedWallet}
              onSubmit={handleFormSubmit}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function BankDetailsSection({
  selectedBank,
  onSubmit,
  selectedAccount,
  setSelectedAccount,
}: any) {
  const [formData, setFormData] = useState({
    account: "",
    amount: "",
    transactionId: "",
    proof: null as File | null,
  });

  const handleSubmit = () => {
    if (!formData.transactionId.trim()) {
      alert("Please enter a transaction ID");
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Left: Bank Account Details */}
      <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-3xl p-8 shadow-xl border border-indigo-200">
        <h3 className="text-3xl font-bold text-indigo-900 mb-8 pb-4 border-b border-indigo-300">
          Deposit Account Details
        </h3>

        <div className="space-y-6 text-lg">
          <div className="flex justify-between items-center py-3 border-b border-indigo-200">
            <span className="font-semibold text-indigo-800">Payment Type:</span>
            <span className="text-indigo-900">Bank Transfer</span>
          </div>

          <div className="flex justify-between items-center py-3 border-b border-indigo-200">
            <span className="font-semibold text-indigo-800">Status:</span>
            <span
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                selectedBank.active
                  ? "bg-green-200 text-green-800"
                  : "bg-red-200 text-red-800"
              }`}
            >
              {selectedBank.active ? "Active Account" : "Inactive"}
            </span>
          </div>

          <div className="flex justify-between items-center py-3 border-b border-indigo-200">
            <span className="font-semibold text-indigo-800">
              Account Holder:
            </span>
            <span className="text-indigo-900 font-medium">
              {selectedBank.accountHolderName}
            </span>
          </div>

          <div className="flex justify-between items-center py-3 border-b border-indigo-200">
            <span className="font-semibold text-indigo-800">
              Account Number:
            </span>
            <span className="text-indigo-900 font-mono tracking-wider">
              {selectedBank.accountNumber}
            </span>
          </div>

          <div className="flex justify-between items-center py-3 border-b border-indigo-200">
            <span className="font-semibold text-indigo-800">IFSC Code:</span>
            <span className="text-indigo-900 font-mono">
              {selectedBank.ifsc_swift}
            </span>
          </div>

          <div className="flex justify-between items-center py-3">
            <span className="font-semibold text-indigo-800">Bank Name:</span>
            <span className="text-indigo-900 font-medium">
              {selectedBank.bankName}
            </span>
          </div>
        </div>

        {/* QR Code Section */}
        <div className="mt-8 text-center">
          <div className="w-48 h-48 mx-auto bg-gray-100 rounded-2xl shadow-lg border-4 border-white flex items-center justify-center">
            <span className="text-gray-500">QR Code</span>
          </div>
          <div className="mt-6 space-y-3">
            <a
              href={selectedBank.qrCode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-indigo-700 hover:text-indigo-900 underline text-lg font-semibold"
            >
              View Full QR Code
            </a>
            <br />
            <a
              href={selectedBank.paymentLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
            >
              Open Payment Link
            </a>
          </div>
        </div>
      </div>

      {/* Right: Deposit Form */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-200">
        <h3 className="text-3xl font-bold text-gray-900 mb-8 pb-4 border-b border-gray-200">
          Submit Deposit Details
        </h3>

        <div className="space-y-8">
          <div>
            <label className="block text-xl font-semibold text-gray-800 mb-3">
              Select Account
            </label>
            <AccountDropdown
              options={AccountTypeOption}
              selected={selectedAccount}
              onSelect={setSelectedAccount}
              placeholder="Choose your account"
            />
          </div>

          <div>
            <label className="block text-xl font-semibold text-gray-800 mb-3">
              Deposit Amount ($)
            </label>
            <input
              type="number"
              value={formData.amount}
              onChange={(e) =>
                setFormData({ ...formData, amount: e.target.value })
              }
              placeholder="Enter amount to deposit"
              className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg focus:border-indigo-500 focus:outline-none transition"
            />
            <p className="text-gray-500 mt-2 text-lg">
              No minimum deposit required
            </p>
          </div>

          <div>
            <label className="block text-xl font-semibold text-gray-800 mb-3">
              Transaction ID <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.transactionId}
              onChange={(e) =>
                setFormData({ ...formData, transactionId: e.target.value })
              }
              placeholder="Enter your transaction ID"
              className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg focus:border-indigo-500 focus:outline-none transition"
            />
          </div>

          <div>
            <label className="block text-xl font-semibold text-gray-800 mb-3">
              Upload Payment Proof
            </label>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) =>
                setFormData({ ...formData, proof: e.target.files?.[0] || null })
              }
              className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg focus:border-indigo-500 focus:outline-none transition file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-lg file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
            />
            <p className="text-gray-500 mt-2 text-lg">
              Supported: PDF, JPG, JPEG, PNG
            </p>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-5 rounded-2xl font-bold text-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Submit Deposit Request
          </button>
        </div>
      </div>
    </div>
  );
}
function WalletDetailsSection({ selectedWallet, onSubmit }: any) {
  const [formData, setFormData] = useState({
    account: "",
    amount: "",
    transactionId: "",
    proof: null as File | null,
  });

  const handleSubmit = () => {
    if (!formData.transactionId.trim()) {
      alert("Please enter a transaction ID");
      return;
    }
    onSubmit(formData);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(selectedWallet.walletAddress);
    alert("Wallet address copied to clipboard!");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 grid grid-cols-1">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Wallet Details */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 shadow-xl border border-purple-200">
          <h3 className="text-3xl font-bold text-purple-900 mb-8 text-center">
            Wallet Information
          </h3>

          {/* Parent grid: Wallet Info (left) + QR Code (right) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Wallet Info Cards (Left) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-lg">
              <div className="bg-white rounded-2xl p-6 shadow-md">
                <span className="font-semibold text-purple-800 block mb-2">
                  Payment Type:
                </span>
                <span className="text-purple-900">
                  E-Wallet (Cryptocurrency)
                </span>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md">
                <span className="font-semibold text-purple-800 block mb-2">
                  Status:
                </span>
                <span
                  className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
                    selectedWallet.active
                      ? "bg-green-200 text-green-800"
                      : "bg-red-200 text-red-800"
                  }`}
                >
                  {selectedWallet.active ? "Active Wallet" : "Inactive"}
                </span>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md">
                <span className="font-semibold text-purple-800 block mb-2">
                  Wallet Name:
                </span>
                <span className="text-purple-900 font-medium">
                  {selectedWallet.walletName}
                </span>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md">
                <span className="font-semibold text-purple-800 block mb-2">
                  Wallet Address:
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-purple-900 font-mono text-sm break-all">
                    {selectedWallet.walletAddress}
                  </span>
                  <button
                    onClick={copyToClipboard}
                    className="p-2 bg-purple-100 hover:bg-purple-200 rounded-lg transition"
                    aria-label="Copy wallet address"
                  >
                    <Copy size={20} className="text-purple-700" />
                  </button>
                </div>
              </div>
            </div>

            {/* QR Code (Right) */}
            <div className="text-center">
              <div className="w-48 h-48 mx-auto bg-gray-100 rounded-2xl shadow-lg border-4 border-white flex items-center justify-center">
                <span className="text-gray-500">QR Code</span>
              </div>
              <div className="mt-6 space-y-3">
                <a
                  href={selectedWallet.qrCode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-indigo-700 hover:text-indigo-900 underline text-lg font-semibold"
                >
                  View Full QR Code
                </a>
                <br />
                <a
                  href={selectedWallet.paymentLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
                >
                  Open Payment Link
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Deposit Form */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-200">
        <h3 className="text-3xl font-bold text-gray-900 mb-8 pb-4 border-b border-gray-200 text-center">
          Submit Deposit Details
        </h3>

        <div className="space-y-8 max-w-2xl mx-auto">
          <div>
            <label className="block text-xl font-semibold text-gray-800 mb-3">
              Select Account
            </label>
          </div>

          <div>
            <label className="block text-xl font-semibold text-gray-800 mb-3">
              Deposit Amount ($)
            </label>
            <input
              type="number"
              value={formData.amount}
              onChange={(e) =>
                setFormData({ ...formData, amount: e.target.value })
              }
              placeholder="Enter amount to deposit"
              className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg focus:border-purple-500 focus:outline-none transition"
            />
            <p className="text-gray-500 mt-2 text-lg">
              No minimum deposit required
            </p>
          </div>

          <div>
            <label className="block text-xl font-semibold text-gray-800 mb-3">
              Transaction ID <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.transactionId}
              onChange={(e) =>
                setFormData({ ...formData, transactionId: e.target.value })
              }
              placeholder="Enter your transaction ID"
              className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg focus:border-purple-500 focus:outline-none transition"
            />
          </div>

          <div>
            <label className="block text-xl font-semibold text-gray-800 mb-3">
              Upload Payment Proof
            </label>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) =>
                setFormData({ ...formData, proof: e.target.files?.[0] || null })
              }
              className="w-full border-2 border-gray-300 rounded-2xl px-6 py-4 text-lg focus:border-purple-500 focus:outline-none transition file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-lg file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
            />
            <p className="text-gray-500 mt-2 text-lg">
              Supported: PDF, JPG, JPEG, PNG
            </p>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-5 rounded-2xl font-bold text-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Submit Deposit Request
          </button>
        </div>
      </div>
    </div>
  );
}
