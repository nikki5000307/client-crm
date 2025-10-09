"use client";

import { useState } from "react";
import {
  ArrowLeft,
  Check,
  RotateCcw,
  SquareUser,
  Settings,
  Key,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Shield,
  TrendingUp,
  Award,
  Zap,
} from "lucide-react";
import axios from "axios";

interface UserType {
  id: string;
  name: string;
  icon: string;
  description: string;
  permissions: string[];
  gradient: string;
  accentColor: string;
}

const userTypes: UserType[] = [
  {
    id: "BASIC",
    name: "Basic Account",
    icon: "👥",
    description:
      "Perfect for beginners starting their trading journey with essential features and competitive spreads.",
    permissions: [
      "Spreads from 1.6 pips",
      "Leverage up to 1:100",
      "Min deposit $100",
      "All major currency pairs",
      "MT4 & MT5 platforms",
    ],
    gradient: "from-blue-400 to-blue-600",
    accentColor: "blue",
  },
  {
    id: "ECN",
    name: "ECN Account",
    icon: "📝",
    description:
      "Electronic Communication Network account with direct market access and transparent pricing structure.",
    permissions: [
      "Spreads from 0.0 pips",
      "Leverage up to 1:200",
      "Min deposit $500",
      "Direct market access",
      "Commission-based pricing",
    ],
    gradient: "from-emerald-400 to-emerald-600",
    accentColor: "emerald",
  },
  {
    id: "GOLD",
    name: "Gold Account",
    icon: "✍️",
    description:
      "Premium account offering enhanced features and better trading conditions for experienced traders.",
    permissions: [
      "Spreads from 1.6 pips",
      "Leverage up to 1:500",
      "Min deposit $100",
      "All major currency pairs",
      "MT4 & MT5 platforms",
      "Priority customer support",
    ],
    gradient: "from-yellow-400 to-yellow-600",
    accentColor: "yellow",
  },
  {
    id: "PLATINUM",
    name: "Platinum Account",
    icon: "🤝",
    description:
      "High-tier account with exclusive benefits and personalized trading experience for serious traders.",
    permissions: [
      "Spreads from 0.8 pips",
      "Leverage up to 1:400",
      "Min deposit $1,000",
      "Personal account manager",
      "Advanced trading tools",
      "VIP support",
    ],
    gradient: "from-purple-400 to-purple-600",
    accentColor: "purple",
  },
  {
    id: "ELITE",
    name: "Elite Account",
    icon: "👤",
    description:
      "Ultimate trading account with the best conditions and exclusive features for professional traders.",
    permissions: [
      "Spreads from 0.0 pips",
      "Leverage up to 1:200",
      "Min deposit $500",
      "Direct market access",
      "Commission-based pricing",
      "Dedicated relationship manager",
    ],
    gradient: "from-rose-400 to-rose-600",
    accentColor: "rose",
  },
];

const leverageOptions = ["1:100", "1:200", "1:300", "1:400", "1:500"];

export default function UserTypeSelection() {
  const [selectedUserType, setSelectedUserType] = useState<string | null>(null);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [showConfigForm, setShowConfigForm] = useState(false);

  // Form states
  const [leverage, setLeverage] = useState("1:100");
  const [platform, setPlatform] = useState("MetaTrader 5");

  // Custom settings states
  const [expandedCustomCard, setExpandedCustomCard] = useState<string | null>(
    null
  );
  const [customMT5Account, setCustomMT5Account] = useState("");
  const [customInvestorPassword, setCustomInvestorPassword] = useState("");
  const [customMasterPassword, setCustomMasterPassword] = useState("");

  // Password visibility states
  const [showInvestorPassword, setShowInvestorPassword] = useState(false);
  const [showMasterPassword, setShowMasterPassword] = useState(false);

  // Password validation function
  const validatePassword = (password: string) => {
    const conditions = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      numbers: /[0-9]/.test(password),
      special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
    };

    const score = Object.values(conditions).filter(Boolean).length;
    let strength = "";
    let strengthColor = "";

    if (score === 0) {
      strength = "";
      strengthColor = "";
    } else if (score <= 2) {
      strength = "Weak";
      strengthColor = "text-red-500";
    } else if (score <= 3) {
      strength = "Fair";
      strengthColor = "text-yellow-500";
    } else if (score <= 4) {
      strength = "Good";
      strengthColor = "text-blue-500";
    } else {
      strength = "Strong";
      strengthColor = "text-green-500";
    }

    return { conditions, score, strength, strengthColor };
  };

  // Enhanced random generation functions
  const generateRandomMT5Account = () => {
    return Math.floor(
      Math.random() * (99999999 - 10000000) + 10000000
    ).toString();
  };

  const generateSecureRandomPassword = () => {
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const special = "!@#$%^&*()_+-=[]{}";

    let result = "";

    // Ensure at least 2 characters from each category for stronger passwords
    result += uppercase[Math.floor(Math.random() * uppercase.length)];
    result += uppercase[Math.floor(Math.random() * uppercase.length)];
    result += lowercase[Math.floor(Math.random() * lowercase.length)];
    result += lowercase[Math.floor(Math.random() * lowercase.length)];
    result += numbers[Math.floor(Math.random() * numbers.length)];
    result += numbers[Math.floor(Math.random() * numbers.length)];
    result += special[Math.floor(Math.random() * special.length)];
    result += special[Math.floor(Math.random() * special.length)];

    // Fill the rest randomly to make it 12 characters total
    const allChars = uppercase + lowercase + numbers + special;
    for (let i = 8; i < 12; i++) {
      result += allChars[Math.floor(Math.random() * allChars.length)];
    }

    // Shuffle the result multiple times for better randomness
    return result
      .split("")
      .sort(() => Math.random() - 0.5)
      .sort(() => Math.random() - 0.5)
      .join("");
  };

  const handleCardClick = (userTypeId: string) => {
    if (selectedUserType === userTypeId) {
      setExpandedCard(expandedCard === userTypeId ? null : userTypeId);
    } else {
      setSelectedUserType(userTypeId);
      setExpandedCard(userTypeId);
      setTimeout(() => setShowConfigForm(true), 300);
    }
  };

  const handleCustomCardClick = (cardId: string) => {
    setExpandedCustomCard(expandedCustomCard === cardId ? null : cardId);
  };

  const handleBackToSelection = () => {
    setShowConfigForm(false);
    setSelectedUserType(null);
    setExpandedCard(null);
    setLeverage("1:100");
    setPlatform("MetaTrader 5");
    setExpandedCustomCard(null);
    setCustomMT5Account("");
    setCustomInvestorPassword("");
    setCustomMasterPassword("");
  };

  const handleReset = () => {
    setLeverage("1:100");
    setPlatform("MetaTrader 5");
    setExpandedCustomCard(null);
    setCustomMT5Account("");
    setCustomInvestorPassword("");
    setCustomMasterPassword("");
    setShowInvestorPassword(false);
    setShowMasterPassword(false);
  };

  const handleCreateUser = async () => {
    if (!selectedUserType) {
      alert("Please select an account type.");
      return;
    }

    // Validate custom passwords if provided
    if (customInvestorPassword) {
      const investorValidation = validatePassword(customInvestorPassword);
      if (investorValidation.score < 5) {
        alert(
          "Investor password does not meet all security requirements. Please ensure it has at least 8 characters with uppercase, lowercase, numbers, and special characters."
        );
        return;
      }
    }

    if (customMasterPassword) {
      const masterValidation = validatePassword(customMasterPassword);
      if (masterValidation.score < 5) {
        alert(
          "Master password does not meet all security requirements. Please ensure it has at least 8 characters with uppercase, lowercase, numbers, and special characters."
        );
        return;
      }
    }

    const selectedType = userTypes.find((type) => type.id === selectedUserType);

    // Use custom values if provided, otherwise generate secure random ones
    const finalMT5Account = customMT5Account || generateRandomMT5Account();
    const finalInvestorPassword =
      customInvestorPassword || generateSecureRandomPassword();
    const finalMasterPassword =
      customMasterPassword || generateSecureRandomPassword();

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/mt5/create-user`,
        {
          account_type: selectedType?.id,
          mt5_account: finalMT5Account,
          master_password: finalMasterPassword,
          investor_password: finalInvestorPassword,
          leverage,
          platform,
        }
      );
      console.log("User created:", response.data);

      alert(
        `🎉 Account Created Successfully!\n\n` +
          `Account Type: ${selectedType?.name}\n` +
          `Leverage: ${leverage}\n` +
          `Platform: ${platform}\n\n` +
          `📊 Account Details:\n` +
          `MT5 Account: ${finalMT5Account}\n` +
          `Master Password: ${finalMasterPassword}\n` +
          `Investor Password: ${finalInvestorPassword}\n\n` +
          `✅ Your account will be activated within 24 hours!`
      );
      // Reset form after success
      handleReset();
      setShowConfigForm(false);
      setSelectedUserType(null);
      setExpandedCard(null);
    } catch (error: any) {
      console.error(
        "Error creating user:",
        error.response?.data || error.message
      );
      alert(
        error.response?.data?.message ||
          "Failed to create account. Please try again."
      );
    }
  };

  const [open, setOpen] = useState(false);
  const selectedAccountType = userTypes.find(
    (type) => type.id === selectedUserType
  );

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 bg-white">
        {/* Animated gradient orbs */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-96 h-96 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute top-10 right-10 w-96 h-96 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-10 left-1/2 w-96 h-96 bg-gradient-to-r from-rose-400 to-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-4000"></div>
        </div>

        {/* Enhanced floating particles */}
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white rounded-full opacity-20 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 8 + 3}px`,
                height: `${Math.random() * 8 + 3}px`,
                animationDuration: `${Math.random() * 4 + 3}s`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 py-8 px-4 sm:px-6 lg:px-8">
        {/* Enhanced Title Section */}
        <div className="text-center max-w-7xl mx-auto mb-8">
          <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-10 shadow-2xl border border-white/20 glow-card">
            <div className="flex items-center justify-center w-15 h-15 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full shadow-2xl glow-icon">
              <SquareUser className="w-8 h-8" />
            </div>
            <h1 className=" text-4xl font-bold text-gray-500 mb-6 leading-tight bg-gradient-to-r from-white to-blue-200 bg-clip-text ">
              Open New Trading Account
            </h1>
            <p className="text-lg  text-gray-500 mb-4 font-medium">
              Take your strategy further, Create a new trading account and
              explore unlimited opportunities with our advanced trading
              platforms.
            </p>
            <p className="text-lg sm:text-xl text-blue-500 max-w-3xl mx-auto leading-relaxed"></p>
            <div className="flex justify-center space-x-8 mt-8">
              <div className="flex items-center text-blue-500">
                <Shield className="w-5 h-5 mr-2" />
                <span className="text-sm font-medium">Secure</span>
              </div>
              <div className="flex items-center text-blue-500">
                <TrendingUp className="w-5 h-5 mr-2" />
                <span className="text-sm font-medium">Professional</span>
              </div>
              <div className="flex items-center text-blue-500">
                <Award className="w-5 h-5 mr-2" />
                <span className="text-sm font-medium">Award-Winning</span>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced White Container */}
        <div className="max-w-7xl mx-auto backdrop-blur-xl bg-gradient-r from-blue-100 via-indigo-200 to-blue-100 rounded-3xl shadow-2xl py-12 sm:py-16 lg:py-20 border border-white/50 glow-card">
          <div className=" backdrop-blur-xl px-6 sm:px-8 lg:px-12 pb-8">
            {/* Enhanced User Type Cards */}
            <div className=" backdrop-blur-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12">
              {userTypes.map((userType, index) => {
                const isSelected = selectedUserType === userType.id;
                return (
                  <div
                    key={userType.id}
                    className={`relative cursor-pointer transition-all duration-500 hover:transform hover:-translate-y-3 animate-fadeInUp`}
                    style={{ animationDelay: `${index * 100}ms` }}
                    onClick={() => handleCardClick(userType.id)}
                  >
                    <div
                      className={`rounded-2xl p-6 border-2 min-h-[180px] flex flex-col justify-center items-center text-center relative overflow-hidden
                        ${
                          isSelected
                            ? `bg-gradient-to-br ${userType.gradient} text-white border-transparent shadow-2xl glow-selected`
                            : "bg-white/90 backdrop-blur-sm border-gray-200 hover:border-blue-300 shadow-xl hover:shadow-2xl glow-hover"
                        }
                      `}
                    >
                      {/* Background pattern */}
                      <div className="absolute inset-0 opacity-10">
                        <div
                          className="w-full h-full"
                          style={{
                            backgroundImage: `radial-gradient(circle at 20% 80%, ${isSelected ? "white" : "#3b82f6"} 1px, transparent 1px)`,
                            backgroundSize: "20px 20px",
                          }}
                        />
                      </div>

                      {/* Selected indicator */}
                      {isSelected && (
                        <div className="absolute -top-3 -right-3 w-10 h-10 bg-white rounded-full z-20 flex items-center justify-center shadow-lg border-4 border-white glow-check">
                          <Check className="w-5 h-5  text-green-600" />
                        </div>
                      )}

                      <div className="relative z-10">
                        <div
                          className={`text-5xl mb-4 ${isSelected ? "animate-bounce" : ""}`}
                        >
                          {userType.icon}
                        </div>
                        <h3
                          className={`text-lg font-bold mb-2 ${isSelected ? "text-white" : "text-gray-800"}`}
                        >
                          {userType.name}
                        </h3>
                        {isSelected && (
                          <div className="flex items-center justify-center mt-2">
                            <Zap className="w-4 h-4 mr-1" />
                            <span className="text-sm font-medium">
                              Selected
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Back Button */}
            <div className="flex justify-start mb-8">
              <button
                onClick={handleBackToSelection}
                className="flex items-center text-gray-600 hover:text-gray-800 font-medium transition-all hover:scale-105 transform bg-white/80 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg hover:shadow-xl"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                BACK TO ACCOUNT PAGE
              </button>
            </div>

            {/* Enhanced Configuration Form */}
            {showConfigForm && selectedUserType && selectedAccountType && (
              <div className="backdrop-blur-sm bg-gradient-to-br from-white/80 to-gray-50/80 rounded-3xl p-8 sm:p-10 shadow-2xl border border-white/60 glow-form">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-8 text-center bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text ">
                  Configure {selectedAccountType.name}
                </h3>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  {/* Left Column - Form Controls */}
                  <div className="space-y-8">
                    {/* Leverage Card */}
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 glow-input relative z-50">
                      <label className="text-lg font-bold text-gray-700 mb-4 flex items-center">
                        <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
                        Leverage Selection *
                      </label>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setOpen(!open)}
                          className="flex items-center justify-between w-full px-4 py-4 bg-gradient-to-r from-white to-gray-50 
        border-2 border-gray-300 rounded-xl shadow-sm text-base font-medium text-gray-700 
        hover:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-200 
        transition-all duration-200 hover:shadow-lg"
                        >
                          <span className="flex items-center">
                            <span className="text-blue-600 font-bold mr-2">
                              {leverage}
                            </span>
                            <span className="text-sm text-gray-500">
                              Trading Leverage
                            </span>
                          </span>
                          <ChevronDown
                            className={`ml-2 h-5 w-5 transition-transform duration-200 text-gray-400 ${
                              open ? "rotate-180" : "rotate-0"
                            }`}
                          />
                        </button>

                        {open && (
                          <ul className="absolute z-50 mt-2 w-full bg-white border border-gray-300 rounded-xl shadow-2xl overflow-hidden">
                            {leverageOptions.map((option) => (
                              <li
                                key={option}
                                onClick={() => {
                                  setLeverage(option);
                                  setOpen(false);
                                }}
                                className="px-4 py-3 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 cursor-pointer text-base text-gray-700 transition-all border-b border-gray-100 last:border-b-0 hover:text-blue-700 font-medium"
                              >
                                {option}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    {/* Platform Card */}
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 glow-input relative z-10">
                      <label className=" text-lg font-bold text-gray-700 mb-4 flex items-center">
                        <Settings className="w-5 h-5 mr-2 text-emerald-600" />
                        Trading Platform
                      </label>
                      <input
                        type="text"
                        value={platform}
                        onChange={(e) => setPlatform(e.target.value)}
                        placeholder="Select trading platform"
                        className="w-full h-14 rounded-xl border-2 border-gray-300 focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 text-base px-4 transition-all bg-gradient-to-r from-white to-gray-50 font-medium"
                      />
                    </div>

                    {/* Enhanced Custom Settings Cards */}
                    <div className="space-y-4">
                      <h4 className="text-xl font-bold text-gray-700 mb-6 flex items-center">
                        <Key className="w-6 h-6 mr-2 text-purple-600" />
                        Optional Customizations
                      </h4>

                      {/* Custom MT5 Account Card */}
                      <div className="bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden transition-all duration-300 hover:border-blue-400 shadow-lg glow-card-mini">
                        <button
                          onClick={() => handleCustomCardClick("mt5Account")}
                          className="w-full p-5 bg-gradient-to-r from-white to-blue-50 hover:from-blue-50 hover:to-blue-100 flex items-center justify-between text-left transition-all"
                        >
                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-4">
                              <Settings className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <span className="font-bold text-gray-800 text-base block">
                                Custom MT5 Account
                              </span>
                              <span className="text-sm text-gray-600">
                                Set your own account number
                              </span>
                            </div>
                          </div>
                          {expandedCustomCard === "mt5Account" ? (
                            <ChevronUp className="w-5 h-5 text-gray-500" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-500" />
                          )}
                        </button>

                        {expandedCustomCard === "mt5Account" && (
                          <div className="p-6 bg-gradient-to-r from-gray-50 to-blue-50 border-t border-gray-200">
                            <label className="block text-sm font-bold text-gray-700 mb-3">
                              MT5 Account Number
                            </label>
                            <input
                              type="text"
                              value={customMT5Account}
                              onChange={(e) =>
                                setCustomMT5Account(e.target.value)
                              }
                              placeholder="Enter 8-digit account number"
                              className="w-full h-12 rounded-xl border-2 border-gray-300 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 text-sm px-4 transition-all bg-white font-mono"
                              maxLength={8}
                            />
                            <p className="text-xs text-gray-600 mt-3 bg-white/70 p-2 rounded-lg">
                              💡 Leave empty for auto-generated secure account
                              number
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Enhanced Custom Passwords Card */}
                      <div className="bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-2xl overflow-hidden transition-all duration-300 hover:border-green-400 shadow-lg glow-card-mini">
                        <button
                          onClick={() => handleCustomCardClick("passwords")}
                          className="w-full p-5 bg-gradient-to-r from-white to-green-50 hover:from-green-50 hover:to-green-100 flex items-center justify-between text-left transition-all"
                        >
                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-4">
                              <Key className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <span className="font-bold text-gray-800 text-base block">
                                Custom Passwords
                              </span>
                              <span className="text-sm text-gray-600">
                                Set master & investor passwords
                              </span>
                            </div>
                          </div>
                          {expandedCustomCard === "passwords" ? (
                            <ChevronUp className="w-5 h-5 text-gray-500" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-500" />
                          )}
                        </button>

                        {expandedCustomCard === "passwords" && (
                          <div className="p-6 bg-gradient-to-r from-gray-50 to-green-50 border-t border-gray-200 space-y-6">
                            {/* Master Password */}
                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-3">
                                Master Password
                              </label>
                              <div className="relative">
                                <input
                                  type={
                                    showInvestorPassword ? "text" : "password"
                                  }
                                  value={customInvestorPassword}
                                  onChange={(e) =>
                                    setCustomInvestorPassword(e.target.value)
                                  }
                                  placeholder="Enter master password"
                                  className="w-full h-12 rounded-xl border-2 border-gray-300 focus:ring-4 focus:ring-green-500/20 focus:border-green-500 text-sm px-4 pr-12 transition-all bg-white font-mono"
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    setShowInvestorPassword(
                                      !showInvestorPassword
                                    )
                                  }
                                  className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-gray-600"
                                >
                                  {showInvestorPassword ? (
                                    <EyeOff className="w-4 h-4" />
                                  ) : (
                                    <Eye className="w-4 h-4" />
                                  )}
                                </button>
                              </div>

                              {customInvestorPassword && (
                                <div className="mt-3 bg-white/80 p-3 rounded-xl">
                                  {(() => {
                                    const validation = validatePassword(
                                      customInvestorPassword
                                    );
                                    return (
                                      <div>
                                        <div className="flex items-center gap-3 mb-3">
                                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                                            <div
                                              className={`h-2 rounded-full transition-all duration-500 ${
                                                validation.score <= 2
                                                  ? "bg-red-500"
                                                  : validation.score <= 3
                                                    ? "bg-yellow-500"
                                                    : validation.score <= 4
                                                      ? "bg-blue-500"
                                                      : "bg-green-500"
                                              }`}
                                              style={{
                                                width: `${(validation.score / 5) * 100}%`,
                                              }}
                                            />
                                          </div>
                                          <span
                                            className={`text-xs font-bold ${validation.strengthColor}`}
                                          >
                                            {validation.strength}
                                          </span>
                                        </div>
                                        <div className="grid grid-cols-1 gap-2">
                                          {Object.entries(
                                            validation.conditions
                                          ).map(([key, isValid]) => {
                                            const labels = {
                                              length: "At least 8 characters",
                                              uppercase:
                                                "Uppercase letter (A-Z)",
                                              lowercase:
                                                "Lowercase letter (a-z)",
                                              numbers: "Number (0-9)",
                                              special:
                                                "Special character (@, #, *, etc.)",
                                            };
                                            return (
                                              <div
                                                key={key}
                                                className={`flex items-center text-xs transition-all duration-300 ${isValid ? "text-green-600" : "text-gray-400"}`}
                                              >
                                                <div
                                                  className={`w-3 h-3 rounded-full mr-2 transition-all duration-300 ${isValid ? "bg-green-500 shadow-lg" : "bg-gray-300"}`}
                                                />
                                                {
                                                  labels[
                                                    key as keyof typeof labels
                                                  ]
                                                }
                                              </div>
                                            );
                                          })}
                                        </div>
                                      </div>
                                    );
                                  })()}
                                </div>
                              )}
                            </div>

                            {/* Investor Password */}
                            <div>
                              <label className="block text-sm font-bold text-gray-700 mb-3">
                                Investor Password
                              </label>
                              <div className="relative">
                                <input
                                  type={
                                    showMasterPassword ? "text" : "password"
                                  }
                                  value={customMasterPassword}
                                  onChange={(e) =>
                                    setCustomMasterPassword(e.target.value)
                                  }
                                  placeholder="Enter investor password"
                                  className="w-full h-12 rounded-xl border-2 border-gray-300 focus:ring-4 focus:ring-green-500/20 focus:border-green-500 text-sm px-4 pr-12 transition-all bg-white font-mono"
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    setShowMasterPassword(!showMasterPassword)
                                  }
                                  className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-gray-600"
                                >
                                  {showMasterPassword ? (
                                    <EyeOff className="w-4 h-4" />
                                  ) : (
                                    <Eye className="w-4 h-4" />
                                  )}
                                </button>
                              </div>

                              {customMasterPassword && (
                                <div className="mt-3 bg-white/80 p-3 rounded-xl">
                                  {(() => {
                                    const validation =
                                      validatePassword(customMasterPassword);
                                    return (
                                      <div>
                                        <div className="flex items-center gap-3 mb-3">
                                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                                            <div
                                              className={`h-2 rounded-full transition-all duration-500 ${
                                                validation.score <= 2
                                                  ? "bg-red-500"
                                                  : validation.score <= 3
                                                    ? "bg-yellow-500"
                                                    : validation.score <= 4
                                                      ? "bg-blue-500"
                                                      : "bg-green-500"
                                              }`}
                                              style={{
                                                width: `${(validation.score / 5) * 100}%`,
                                              }}
                                            />
                                          </div>
                                          <span
                                            className={`text-xs font-bold ${validation.strengthColor}`}
                                          >
                                            {validation.strength}
                                          </span>
                                        </div>
                                        <div className="grid grid-cols-1 gap-2">
                                          {Object.entries(
                                            validation.conditions
                                          ).map(([key, isValid]) => {
                                            const labels = {
                                              length: "At least 8 characters",
                                              uppercase:
                                                "Uppercase letter (A-Z)",
                                              lowercase:
                                                "Lowercase letter (a-z)",
                                              numbers: "Number (0-9)",
                                              special:
                                                "Special character (@, #, *, etc.)",
                                            };
                                            return (
                                              <div
                                                key={key}
                                                className={`flex items-center text-xs transition-all duration-300 ${isValid ? "text-green-600" : "text-gray-400"}`}
                                              >
                                                <div
                                                  className={`w-3 h-3 rounded-full mr-2 transition-all duration-300 ${isValid ? "bg-green-500 shadow-lg" : "bg-gray-300"}`}
                                                />
                                                {
                                                  labels[
                                                    key as keyof typeof labels
                                                  ]
                                                }
                                              </div>
                                            );
                                          })}
                                        </div>
                                      </div>
                                    );
                                  })()}
                                </div>
                              )}
                            </div>

                            <div className="bg-blue-50 p-4 rounded-xl border-l-4 border-blue-400">
                              <p className="text-xs text-blue-700 font-medium">
                                🔒 Leave empty for auto-generated secure
                                passwords that meet all security requirements
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Column - Enhanced Account Details */}
                  <div>
                    <div className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-sm rounded-2xl p-8 border-2 border-white/60 shadow-2xl glow-details">
                      {/* Account Header */}
                      <div className="text-center mb-8">
                        <div
                          className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r ${selectedAccountType.gradient} shadow-2xl mb-4 glow-icon`}
                        >
                          <span className="text-3xl">
                            {selectedAccountType.icon}
                          </span>
                        </div>
                        <h4 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
                          {selectedAccountType.name}
                        </h4>
                        <div
                          className={`inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r ${selectedAccountType.gradient} text-white text-sm font-bold shadow-lg`}
                        >
                          <Award className="w-4 h-4 mr-2" />
                          Premium Account
                        </div>
                      </div>

                      {/* Description with background */}
                      <div className="mb-8 relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl opacity-50"></div>
                        <div className="relative p-6">
                          <p className="text-gray-700 text-lg leading-relaxed font-medium">
                            {selectedAccountType.description}
                          </p>
                        </div>
                      </div>

                      {/* Enhanced Features Section */}
                      <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-200 shadow-inner">
                        <h5 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                          <div
                            className={`w-8 h-8 rounded-lg bg-gradient-to-r ${selectedAccountType.gradient} flex items-center justify-center mr-3`}
                          >
                            <Check className="w-4 h-4 text-white" />
                          </div>
                          Account Features
                        </h5>
                        <div className="space-y-4">
                          {selectedAccountType.permissions.map(
                            (permission, index) => (
                              <div
                                key={index}
                                className="flex items-center p-3 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 animate-slideInLeft"
                                style={{ animationDelay: `${index * 150}ms` }}
                              >
                                <div
                                  className={`w-6 h-6 rounded-full bg-gradient-to-r ${selectedAccountType.gradient} flex items-center justify-center mr-4 flex-shrink-0`}
                                >
                                  <Check className="w-3 h-3 text-white" />
                                </div>
                                <span className="text-gray-800 font-medium">
                                  {permission}
                                </span>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Enhanced Info Banner */}
                <div className="mt-10 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border-l-4 border-blue-500 p-6 rounded-2xl shadow-lg">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                        <Shield className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <p className="text-blue-800 font-bold text-lg mb-1">
                        🚀 Account Activation Process
                      </p>
                      <p className="text-blue-700 text-base">
                        Your account will be activated within 24 hours after
                        verification. You'll receive email confirmation with
                        login details.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Enhanced Action Buttons */}
                <div className="flex flex-col sm:flex-row justify-center gap-6 mt-10">
                  <button
                    onClick={handleReset}
                    className="group bg-gradient-to-r from-gray-200 to-gray-300 hover:from-gray-300 hover:to-gray-400 text-gray-700 font-bold py-4 px-8 rounded-2xl transition-all duration-300 text-lg shadow-xl flex items-center justify-center hover:scale-105 transform hover:shadow-2xl"
                  >
                    <RotateCcw className="w-5 h-5 mr-3 group-hover:rotate-180 transition-transform duration-300" />
                    Reset Configuration
                  </button>

                  <button
                    onClick={handleCreateUser}
                    className="group bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 hover:from-blue-700 hover:via-blue-800 hover:to-indigo-800 text-white font-bold py-4 px-10 rounded-2xl transition-all duration-300 text-lg shadow-2xl hover:scale-105 transform hover:shadow-3xl glow-button"
                  >
                    <div className="flex items-center justify-center">
                      <Award className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform duration-300" />
                      Create Trading Account
                      <Zap className="w-5 h-5 ml-3 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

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
