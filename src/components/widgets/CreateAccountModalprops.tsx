import { useState } from "react";
import { X, TrendingUp, Shield, Star, Zap, Crown } from "lucide-react";

type AccountType = "Basic" | "Gold" | "Elite" | "ECN" | "Platinum";

type AccountOption = {
  name: AccountType;
  color: string;
  textColor: string;
  bgGradient: string;
  icon: React.ReactNode;
  description: string;
};

interface CreateAccountModalProps {
  open: boolean;
  onClose: () => void;
}

const accountTypes: AccountOption[] = [
  {
    name: "Basic",
    color: "bg-gradient-to-br from-blue-400 to-blue-600",
    textColor: "text-white",
    bgGradient: "from-blue-100 to-blue-200",
    icon: <TrendingUp className="w-6 h-6" />,
    description: "Perfect for beginners",
  },
  {
    name: "Gold",
    color: "bg-gradient-to-br from-yellow-400 to-orange-500",
    textColor: "text-white",
    bgGradient: "from-yellow-100 to-orange-200",
    icon: <Star className="w-6 h-6" />,
    description: "Enhanced features",
  },
  {
    name: "Elite",
    color: "bg-gradient-to-br from-purple-500 to-indigo-600",
    textColor: "text-white",
    bgGradient: "from-purple-100 to-indigo-200",
    icon: <Crown className="w-6 h-6" />,
    description: "Premium trading",
  },
  {
    name: "ECN",
    color: "bg-gradient-to-br from-red-500 to-pink-600",
    textColor: "text-white",
    bgGradient: "from-red-100 to-pink-200",
    icon: <Zap className="w-6 h-6" />,
    description: "Fast execution",
  },
  {
    name: "Platinum",
    color: "bg-gradient-to-br from-gray-600 to-gray-800",
    textColor: "text-white",
    bgGradient: "from-gray-200 to-gray-300",
    icon: <Shield className="w-6 h-6" />,
    description: "Ultimate protection",
  },
];

export default function CreateAccountModal({
  open,
  onClose,
}: CreateAccountModalProps) {
  const [selectedType, setSelectedType] = useState<AccountType | null>(null);
  const [step, setStep] = useState(1);

  const handleNext = () => {
    if (selectedType) setStep(2);
  };

  const handleBack = () => setStep(1);

  const selectedAccount = accountTypes.find((acc) => acc.name === selectedType);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="w-full max-w-3xl transform overflow-hidden rounded-3xl bg-white shadow-2xl transition-all relative">
          {/* Colorful Header */}
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-6 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-pink-400/20 animate-pulse"></div>
            <div className="flex justify-between items-center relative z-10">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {step === 1
                    ? "🚀 Open New Trading Account"
                    : "⚙️ Account Configuration"}
                </h2>
                <p className="text-blue-100 text-sm mt-1">
                  {step === 1
                    ? "Choose your perfect trading account"
                    : "Configure your account settings"}
                </p>
              </div>
              <button
                className="text-white/80 hover:text-white bg-white/20 hover:bg-white/30 rounded-full p-2 transition-all"
                onClick={onClose}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-pink-400/20 rounded-full blur-3xl"></div>
          </div>

          <div className="p-8">
            {/* Step 1 – Account Selection */}
            {step === 1 && (
              <div className="space-y-8">
                <div className="text-center">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Create a new trading account to diversify your trading
                    strategy and explore new opportunities.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {accountTypes.map((type: AccountOption) => (
                    <div
                      key={type.name}
                      onClick={() => setSelectedType(type.name)}
                      className={`cursor-pointer rounded-2xl p-6 shadow-lg transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl group relative overflow-hidden
                        ${
                          selectedType === type.name
                            ? `ring-4 ring-indigo-400 ring-opacity-75 scale-105 ${type.color}`
                            : `${type.color} hover:scale-105`
                        }`}
                    >
                      {/* Background glow effect */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                      <div className="relative z-10 text-center">
                        <div className="mb-4 flex justify-center">
                          {type.icon}
                        </div>
                        <h4
                          className={`font-bold text-xl mb-2 ${type.textColor}`}
                        >
                          {type.name}
                        </h4>
                        <p className={`text-sm ${type.textColor} opacity-90`}>
                          {type.description}
                        </p>
                      </div>

                      {/* Selection indicator */}
                      {selectedType === type.name && (
                        <div className="absolute top-3 right-3">
                          <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-100">
                  <a
                    href="../pages/sidebarpages/Myaccountpages/OpenNewAccount.tsx"
                    className="text-indigo-600 text-sm hover:text-indigo-800 font-medium hover:underline transition-colors flex items-center gap-2"
                  >
                    <span>📖 Know more about the accounts</span>
                  </a>
                  <button
                    disabled={!selectedType}
                    onClick={handleNext}
                    className={`px-8 py-3 rounded-xl font-semibold transition-all transform ${
                      selectedType
                        ? "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl hover:scale-105"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}

            {/* Step 2 – Account Configuration */}
            {step === 2 && (
              <div className="space-y-8">
                <div className="text-center">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Configure your account settings and trading parameters.
                  </p>
                </div>

                {/* Selected Account Display */}
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-700 mb-4">
                    Selected Account Type:
                  </p>
                  {selectedAccount && (
                    <div
                      className={`inline-flex items-center gap-3 ${selectedAccount.color} px-6 py-3 rounded-2xl shadow-lg`}
                    >
                      {selectedAccount.icon}
                      <span
                        className={`font-bold text-lg ${selectedAccount.textColor}`}
                      >
                        {selectedType}
                      </span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-gray-800 flex items-center gap-2">
                      <span className="text-lg">⚡</span>
                      Leverage Ratio
                    </label>

                    <select className="w-full rounded-xl border border-gray-300 bg-gradient-to-r from-gray-50 to-gray-100 text-gray-800 px-4 py-3 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition-all duration-200 cursor-pointer">
                      <option className="bg-white text-gray-800 py-2 hover:bg-indigo-50">
                        100:1
                      </option>
                      <option className="bg-white text-gray-800 py-2 hover:bg-indigo-50">
                        200:1
                      </option>
                      <option className="bg-white text-gray-800 py-2 hover:bg-indigo-50">
                        500:1
                      </option>
                    </select>
                  </div>

                  <div className="space-y-3">
                    <label className=" text-sm font-semibold text-gray-800 flex items-center gap-2">
                      <span className="text-lg">💻</span>
                      Trading Platform
                    </label>
                    <input
                      type="text"
                      className="w-full rounded-2xl border-2 border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50 text-gray-800 px-4 py-4 focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:border-indigo-400 transition-all shadow-inner"
                      value="MetaTrader 5"
                      readOnly
                    />
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-r from-blue-100 via-blue-50 to-indigo-100 rounded-2xl border-l-4 border-blue-500 shadow-inner">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">ℹ️</span>
                    <div>
                      <strong className="text-blue-900 text-lg">
                        Account Creation Process:
                      </strong>
                      <p className="text-blue-800 mt-2 leading-relaxed">
                        Your new trading account will be created instantly upon
                        submission. You can fund it from your existing accounts
                        or make a new deposit once the account is active.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between gap-4">
                  <button
                    onClick={handleBack}
                    className="px-8 py-3 rounded-xl font-semibold text-gray-700 border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-all transform hover:scale-105"
                  >
                    ← Back
                  </button>
                  <button className="px-8 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold transition-all transform hover:scale-105 shadow-lg hover:shadow-xl">
                    ✨ Create Trading Account
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
