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
} from "lucide-react";

interface UserType {
  id: string;
  name: string;
  icon: string;
  description: string;
  permissions: string[];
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
  },
];

const leverageOptions = ["1:100", "1:200", "1:300", "1:400 ", "1:500"];

export default function UserTypeSelection() {
  const [selectedUserType, setSelectedUserType] = useState<string | null>(null);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [showConfigForm, setShowConfigForm] = useState(false);

  // Form states
  const [userName] = useState("");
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

  // Random generation functions
  const generateRandomMT5Account = () => {
    return Math.floor(
      Math.random() * (99999999 - 10000000) + 10000000
    ).toString();
  };

  const generateRandomPassword = () => {
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const special = "!@#$%^&*()_+-=[]{}";

    let result = "";
    // Ensure at least one character from each category
    result += uppercase[Math.floor(Math.random() * uppercase.length)];
    result += lowercase[Math.floor(Math.random() * lowercase.length)];
    result += numbers[Math.floor(Math.random() * numbers.length)];
    result += special[Math.floor(Math.random() * special.length)];

    // Fill the rest randomly
    const allChars = uppercase + lowercase + numbers + special;
    for (let i = 4; i < 12; i++) {
      result += allChars[Math.floor(Math.random() * allChars.length)];
    }

    // Shuffle the result
    return result
      .split("")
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

    setLeverage("100:1");
    setPlatform("MetaTrader 5");
    setExpandedCustomCard(null);
    setCustomMT5Account("");
    setCustomInvestorPassword("");
    setCustomMasterPassword("");
  };

  const handleReset = () => {
    setLeverage("100:1");
    setPlatform("MetaTrader 5");
    setExpandedCustomCard(null);
    setCustomMT5Account("");
    setCustomInvestorPassword("");
    setCustomMasterPassword("");
    setShowInvestorPassword(false);
    setShowMasterPassword(false);
  };

  const handleCreateUser = () => {
    if (!selectedUserType || !userName) {
      alert("Please fill in all required fields.");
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

    // Use custom values if provided, otherwise generate random ones
    const finalMT5Account = customMT5Account || generateRandomMT5Account();
    const finalInvestorPassword =
      customInvestorPassword || generateRandomPassword();
    const finalMasterPassword =
      customMasterPassword || generateRandomPassword();

    alert(
      `User created successfully!\n\nName: ${userName}\nLeverage: ${leverage}\nType: ${selectedType?.name}\nPlatform: ${platform}\n\nMT5 Account: ${finalMT5Account}\nInvestor Password: ${finalInvestorPassword}\nMaster Password: ${finalMasterPassword}`
    );
  };

  const selectedAccountType = userTypes.find(
    (type) => type.id === selectedUserType
  );

  return (
    <div className="min-h-screen bg-white py-8 px-6">
      {/* Title Section */}
      <div className="text-center w-320 mb-2 py-5 rounded-4xl gap-4 drop-shadow-xl mx-auto bg-gradient-to-r from-blue-600 via-sky-300 to-blue-600">
        <div className="mb-2 gap-3">
          <div className="flex items-center justify-center w-20 h-20 mx-auto mb-5 gap-2 bg-gradient-to-r from-blue-600 to-blue-400 text-white rounded-full">
            <SquareUser className="w-10 h-10" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Open New Trading Account
          </h1>
          <p className="text-lg text-white mb-2">Take your strategy further</p>
          <p className="text-lg text-gray-700 mb-2">
            Create a new trading account and explore unlimited opportunities.
          </p>
        </div>
      </div>

      {/* White Container */}
      <div className="max-w-7xl mx-auto mt-16 bg-white rounded-3xl shadow-2xl py-16 overflow-hidden">
        {/* Main Content Area */}
        <div className="px-8 pb-8">
          {/* User Type Cards */}
          <div className="flex justify-center items-end gap-4 mb-10">
            {userTypes.map((userType) => {
              const isSelected = selectedUserType === userType.id;

              return (
                <div
                  key={userType.id}
                  className={`relative cursor-pointer transition-all duration-300 flex-shrink-0 w-50 hover:transform hover:-translate-y-2`}
                  onClick={() => handleCardClick(userType.id)}
                >
                  <div
                    className={`rounded-2xl p-6 border-2 min-h-[160px] flex flex-col justify-center items-center text-center
            ${isSelected ? "bg-white border-blue-500 shadow-xl" : "bg-white border-gray-200 hover:border-blue-300 shadow"}
          `}
                  >
                    {/* Selected Checkmark */}
                    {isSelected && (
                      <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-md border-2 border-white">
                        <Check className="w-5 h-5 text-white" />
                      </div>
                    )}

                    {/* Icon and Title */}
                    <div>
                      <div className="text-4xl mb-3">{userType.icon}</div>
                      <h3
                        className={`text-base font-semibold ${isSelected ? "text-blue-600" : "text-gray-800"}`}
                      >
                        {userType.name}
                      </h3>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Section */}
          <div className="flex justify-between items-center">
            {/* Back Button */}
            <button
              onClick={handleBackToSelection}
              className="flex items-center text-gray-600 hover:text-gray-800 font-medium transition-colors hover:scale-105 transform"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              BACK TO ACCOUNT PAGE
            </button>
          </div>

          {/* Configuration Form */}
          {showConfigForm && selectedUserType && selectedAccountType && (
            <div className="mt-8 bg-gray-50 rounded-2xl p-8 shadow-inner">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                Configure {selectedAccountType.name}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Column - User Info & Custom Settings */}
                <div className="space-y-6">
                  {/* Basic User Info */}

                  <div>
                    <label className="block text-base font-semibold text-gray-700 mb-3">
                      Leverage *
                    </label>
                    <select
                      value={leverage}
                      onChange={(e) => setLeverage(e.target.value)}
                      className="w-full h-14 rounded-xl border border-gray-200 focus:ring-4 focus:ring-green-500/20 focus:border-green-500 text-base px-4 transition-all"
                    >
                      {leverageOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-base font-semibold text-gray-700 mb-3">
                      Platform
                    </label>
                    <input
                      type="text"
                      value={platform}
                      onChange={(e) => setPlatform(e.target.value)}
                      placeholder="Trading platform"
                      className="w-full h-14 rounded-xl border-2 border-gray-300 focus:ring-4 focus:ring-green-500/20 focus:border-green-500 text-base px-4 transition-all"
                    />
                  </div>

                  {/* Custom Settings Cards */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-gray-700 mb-4">
                      Custom Settings (Optional)
                    </h4>

                    {/* Custom MT5 Account Card */}
                    <div className="border-2 border-gray-200 rounded-xl overflow-hidden transition-all duration-300 hover:border-blue-300">
                      <button
                        onClick={() => handleCustomCardClick("mt5Account")}
                        className="w-full p-4 bg-white hover:bg-gray-50 flex items-center justify-between text-left transition-colors"
                      >
                        <div className="flex items-center">
                          <Settings className="w-5 h-5 text-blue-600 mr-3" />
                          <span className="font-medium text-gray-800">
                            Create Custom MT5 Account Number
                          </span>
                        </div>
                        {expandedCustomCard === "mt5Account" ? (
                          <ChevronUp className="w-5 h-5 text-gray-500" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-500" />
                        )}
                      </button>

                      {expandedCustomCard === "mt5Account" && (
                        <div className="p-4 bg-gray-50 border-t border-gray-200">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Set MT5 Account Number
                          </label>
                          <input
                            type="text"
                            value={customMT5Account}
                            onChange={(e) =>
                              setCustomMT5Account(e.target.value)
                            }
                            placeholder="Enter custom MT5 account number"
                            className="w-full h-12 rounded-lg border-2 border-gray-300 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm px-3 transition-all"
                          />
                          <p className="text-xs text-gray-500 mt-2">
                            Leave empty for auto-generated account number
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Custom Passwords Card */}
                    <div className="border-2 border-gray-200 rounded-xl overflow-hidden transition-all duration-300 hover:border-blue-300">
                      <button
                        onClick={() => handleCustomCardClick("passwords")}
                        className="w-full p-4 bg-white hover:bg-gray-50 flex items-center justify-between text-left transition-colors"
                      >
                        <div className="flex items-center">
                          <Key className="w-5 h-5 text-green-600 mr-3" />
                          <span className="font-medium text-gray-800">
                            Set Custom Investor and Master Password
                          </span>
                        </div>
                        {expandedCustomCard === "passwords" ? (
                          <ChevronUp className="w-5 h-5 text-gray-500" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-500" />
                        )}
                      </button>

                      {expandedCustomCard === "passwords" && (
                        <div className="p-4 bg-gray-50 border-t border-gray-200 space-y-4">
                          {/* Investor Password */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Set Investor Password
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
                                placeholder="Enter investor password"
                                className="w-full h-12 rounded-lg border-2 border-gray-300 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 text-sm px-3 pr-10 transition-all"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  setShowInvestorPassword(!showInvestorPassword)
                                }
                                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600"
                              >
                                {showInvestorPassword ? (
                                  <EyeOff className="w-4 h-4" />
                                ) : (
                                  <Eye className="w-4 h-4" />
                                )}
                              </button>
                            </div>

                            {/* Password Strength for Investor Password */}
                            {customInvestorPassword && (
                              <div className="mt-2">
                                {(() => {
                                  const validation = validatePassword(
                                    customInvestorPassword
                                  );
                                  return (
                                    <div>
                                      {/* Progress Bar */}
                                      <div className="flex items-center gap-2 mb-2">
                                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                                          <div
                                            className={`h-2 rounded-full transition-all duration-300 ${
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
                                          className={`text-xs font-medium ${validation.strengthColor}`}
                                        >
                                          {validation.strength}
                                        </span>
                                      </div>

                                      {/* Validation Conditions */}
                                      <div className="grid grid-cols-1 gap-1">
                                        <div
                                          className={`flex items-center text-xs ${validation.conditions.length ? "text-green-600" : "text-gray-400"}`}
                                        >
                                          <div
                                            className={`w-3 h-3 rounded-full mr-2 ${validation.conditions.length ? "bg-green-500" : "bg-gray-300"}`}
                                          />
                                          At least 8 characters
                                        </div>
                                        <div
                                          className={`flex items-center text-xs ${validation.conditions.uppercase ? "text-green-600" : "text-gray-400"}`}
                                        >
                                          <div
                                            className={`w-3 h-3 rounded-full mr-2 ${validation.conditions.uppercase ? "bg-green-500" : "bg-gray-300"}`}
                                          />
                                          Uppercase letter (A-Z)
                                        </div>
                                        <div
                                          className={`flex items-center text-xs ${validation.conditions.lowercase ? "text-green-600" : "text-gray-400"}`}
                                        >
                                          <div
                                            className={`w-3 h-3 rounded-full mr-2 ${validation.conditions.lowercase ? "bg-green-500" : "bg-gray-300"}`}
                                          />
                                          Lowercase letter (a-z)
                                        </div>
                                        <div
                                          className={`flex items-center text-xs ${validation.conditions.numbers ? "text-green-600" : "text-gray-400"}`}
                                        >
                                          <div
                                            className={`w-3 h-3 rounded-full mr-2 ${validation.conditions.numbers ? "bg-green-500" : "bg-gray-300"}`}
                                          />
                                          Number (0-9)
                                        </div>
                                        <div
                                          className={`flex items-center text-xs ${validation.conditions.special ? "text-green-600" : "text-gray-400"}`}
                                        >
                                          <div
                                            className={`w-3 h-3 rounded-full mr-2 ${validation.conditions.special ? "bg-green-500" : "bg-gray-300"}`}
                                          />
                                          Special character (@, #, *, etc.)
                                        </div>
                                      </div>
                                    </div>
                                  );
                                })()}
                              </div>
                            )}
                          </div>

                          {/* Master Password */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Set Master Password
                            </label>
                            <div className="relative">
                              <input
                                type={showMasterPassword ? "text" : "password"}
                                value={customMasterPassword}
                                onChange={(e) =>
                                  setCustomMasterPassword(e.target.value)
                                }
                                placeholder="Enter master password"
                                className="w-full h-12 rounded-lg border-2 border-gray-300 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 text-sm px-3 pr-10 transition-all"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  setShowMasterPassword(!showMasterPassword)
                                }
                                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600"
                              >
                                {showMasterPassword ? (
                                  <EyeOff className="w-4 h-4" />
                                ) : (
                                  <Eye className="w-4 h-4" />
                                )}
                              </button>
                            </div>

                            {/* Password Strength for Master Password */}
                            {customMasterPassword && (
                              <div className="mt-2">
                                {(() => {
                                  const validation =
                                    validatePassword(customMasterPassword);
                                  return (
                                    <div>
                                      {/* Progress Bar */}
                                      <div className="flex items-center gap-2 mb-2">
                                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                                          <div
                                            className={`h-2 rounded-full transition-all duration-300 ${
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
                                          className={`text-xs font-medium ${validation.strengthColor}`}
                                        >
                                          {validation.strength}
                                        </span>
                                      </div>

                                      {/* Validation Conditions */}
                                      <div className="grid grid-cols-1 gap-1">
                                        <div
                                          className={`flex items-center text-xs ${validation.conditions.length ? "text-green-600" : "text-gray-400"}`}
                                        >
                                          <div
                                            className={`w-3 h-3 rounded-full mr-2 ${validation.conditions.length ? "bg-green-500" : "bg-gray-300"}`}
                                          />
                                          At least 8 characters
                                        </div>
                                        <div
                                          className={`flex items-center text-xs ${validation.conditions.uppercase ? "text-green-600" : "text-gray-400"}`}
                                        >
                                          <div
                                            className={`w-3 h-3 rounded-full mr-2 ${validation.conditions.uppercase ? "bg-green-500" : "bg-gray-300"}`}
                                          />
                                          Uppercase letter (A-Z)
                                        </div>
                                        <div
                                          className={`flex items-center text-xs ${validation.conditions.lowercase ? "text-green-600" : "text-gray-400"}`}
                                        >
                                          <div
                                            className={`w-3 h-3 rounded-full mr-2 ${validation.conditions.lowercase ? "bg-green-500" : "bg-gray-300"}`}
                                          />
                                          Lowercase letter (a-z)
                                        </div>
                                        <div
                                          className={`flex items-center text-xs ${validation.conditions.numbers ? "text-green-600" : "text-gray-400"}`}
                                        >
                                          <div
                                            className={`w-3 h-3 rounded-full mr-2 ${validation.conditions.numbers ? "bg-green-500" : "bg-gray-300"}`}
                                          />
                                          Number (0-9)
                                        </div>
                                        <div
                                          className={`flex items-center text-xs ${validation.conditions.special ? "text-green-600" : "text-gray-400"}`}
                                        >
                                          <div
                                            className={`w-3 h-3 rounded-full mr-2 ${validation.conditions.special ? "bg-green-500" : "bg-gray-300"}`}
                                          />
                                          Special character (@, #, *, etc.)
                                        </div>
                                      </div>
                                    </div>
                                  );
                                })()}
                              </div>
                            )}
                          </div>

                          <p className="text-xs text-gray-500">
                            Leave empty for auto-generated secure passwords
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column - Account Details */}
                <div>
                  <div
                    className="bg-white rounded-xl px-8 py-7 pb-75
                   border border-gray-200 shadow-sm"
                  >
                    <div className="flex items-center mt-2 mb-4">
                      <span className="text-4xl mr-3">
                        {selectedAccountType.icon}
                      </span>
                      <h4 className="text-xl font-bold text-gray-800">
                        {selectedAccountType.name}
                      </h4>
                    </div>

                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {selectedAccountType.description}
                    </p>

                    <h5 className="text-lg font-semibold text-gray-700 mb-3">
                      Account Features:
                    </h5>
                    <div className="space-y-2">
                      {selectedAccountType.permissions.map((permission) => (
                        <div
                          key={permission}
                          className="flex items-center text-gray-700"
                        >
                          <Check className="w-4 h-4 mr-3 text-green-500 flex-shrink-0" />
                          <span className="text-sm">{permission}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Blue Message */}
              <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
                <p className="text-blue-700 font-medium">
                  Your account will be activated within 24 hours after
                  verification.
                </p>
              </div>

              {/* Buttons */}
              <div className="flex justify-center gap-4 mt-8">
                <button
                  onClick={handleReset}
                  className="bg-gray-200 text-gray-700 font-semibold py-4 px-6 rounded-xl transition-all duration-300 text-lg shadow-lg flex items-center hover:bg-gray-300 hover:scale-105 transform"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Reset
                </button>

                <button
                  onClick={handleCreateUser}
                  className="bg-blue-600 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 text-lg shadow-xl hover:bg-blue-700 hover:scale-105 transform hover:shadow-2xl"
                >
                  Create Account
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
