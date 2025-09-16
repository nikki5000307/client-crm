"use client";

import { useState } from "react";
import { ArrowLeft, Plus, Check, RotateCcw, SquareUser } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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

export default function UserTypeSelection() {
  const [selectedUserType, setSelectedUserType] = useState<string | null>(null);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [showConfigForm, setShowConfigForm] = useState(false);

  // Form states
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [platform, setPlatform] = useState("MetaTrader 5");

  const handleCardClick = (userTypeId: string) => {
    if (selectedUserType === userTypeId) {
      setExpandedCard(expandedCard === userTypeId ? null : userTypeId);
    } else {
      setSelectedUserType(userTypeId);
      setExpandedCard(userTypeId);
      setTimeout(() => setShowConfigForm(true), 300);
    }
  };

  const handleBackToSelection = () => {
    setShowConfigForm(false);
    setSelectedUserType(null);
    setExpandedCard(null);
    setUserName("");
    setUserEmail("");
    setPlatform("MetaTrader 5");
  };

  const handleReset = () => {
    setUserName("");
    setUserEmail("");
    setPlatform("MetaTrader 5");
  };

  const handleCreateUser = () => {
    if (!selectedUserType || !userName || !userEmail) {
      alert("Please fill in all required fields.");
      return;
    }

    const selectedType = userTypes.find((type) => type.id === selectedUserType);
    alert(
      `User created successfully!\n\nName: ${userName}\nEmail: ${userEmail}\nType: ${selectedType?.name}\nPlatform: ${platform}`
    );
  };

  const selectedAccountType = userTypes.find(
    (type) => type.id === selectedUserType
  );

  return (
    <div className="min-h-screen bg-white py-10 px-6">
      {/* Title Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 2, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center w-287 mb-2 py-6 rounded-4xl gap-4 drop-shadow-xl mx-auto bg-gradient-to-r from-blue-600 via-sky-300 to-blue-600"
      >
        <div className="mb-3">
          <div className="flex items-center justify-center w-14 h-14 mx-auto mb-4 bg-gradient-to-r from-blue-600 to-blue-400 text-white rounded-full">
            <SquareUser className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Open New Trading Account
          </h1>
          <p className="text-lg  text-white mb-2">Take your strategy further</p>
          <p className="text-lg text-gray-700 mb-2">
            Create a new trading account and explore unlimited opportunities.
          </p>
        </div>
      </motion.div>
      {/* White Container */}
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl py-10 overflow-hidden">
        {/* Main Content Area */}
        <div className="px-8 pb-8">
          {/* User Type Cards */}
          <motion.div
            className="flex justify-center items-end gap-4 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {userTypes.map((userType, index) => {
              const isSelected = selectedUserType === userType.id;

              return (
                <motion.div
                  key={userType.id}
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.8 }}
                  whileHover={{
                    y: -10,
                    transition: { duration: 0.2 },
                  }}
                  className={`relative cursor-pointer transition-all duration-300 flex-shrink-0 w-48`}
                  onClick={() => handleCardClick(userType.id)}
                >
                  <div
                    className={`rounded-2xl p-6 border-2 min-h-[160px] flex flex-col justify-center items-center text-center
            ${isSelected ? "bg-white border-blue-500 shadow-xl" : "bg-white border-gray-200 hover:border-blue-300 shadow"}
          `}
                  >
                    {/* Selected Checkmark */}
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        className="absolute -top-4 -right-4 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-md border-2 border-white"
                      >
                        <Check className="w-5 h-5 text-white" />
                      </motion.div>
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
                </motion.div>
              );
            })}
          </motion.div>

          {/* Bottom Section */}
          <div className="flex justify-between items-center">
            {/* Back Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBackToSelection}
              className="flex items-center text-gray-600 hover:text-gray-800 font-medium transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              BACK TO ACCOUNT PAGE
            </motion.button>
          </div>

          {/* Configuration Form */}
          <AnimatePresence>
            {showConfigForm && selectedUserType && selectedAccountType && (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.5 }}
                className="mt-8 bg-gray-50 rounded-2xl p-8 shadow-inner"
              >
                <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                  Configure {selectedAccountType.name}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Left Column - User Info */}
                  <div className="space-y-6">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <label className="block text-base font-semibold text-gray-700 mb-3">
                        User Name *
                      </label>
                      <input
                        type="text"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder="Enter full name"
                        className="w-full h-14 rounded-xl border-2 border-gray-300 focus:ring-4 focus:ring-green-500/20 focus:border-green-500 text-base px-4 transition-all"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <label className="block text-base font-semibold text-gray-700 mb-3">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        placeholder="Enter email address"
                        className="w-full h-14 rounded-xl border-2 border-gray-300 focus:ring-4 focus:ring-green-500/20 focus:border-green-500 text-base px-4 transition-all"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                    >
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
                    </motion.div>
                  </div>

                  {/* Right Column - Account Details */}
                  <div>
                    <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                      <div className="flex items-center mb-4">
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
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg"
                >
                  <p className="text-blue-700 font-medium">
                    Your account will be activated within 24 hours after
                    verification.
                  </p>
                </motion.div>

                {/* Buttons */}
                <div className="flex justify-center gap-4 mt-8">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleReset}
                    className="bg-gray-200 text-gray-700 font-semibold py-4 px-6 rounded-xl transition-all duration-300 text-lg shadow-lg flex items-center hover:bg-gray-300"
                  >
                    <RotateCcw className="w-5 h-5 mr-2" />
                    Reset
                  </motion.button>

                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 10px 25px rgba(59, 130, 246, 0.3)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCreateUser}
                    className="bg-blue-600 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 text-lg shadow-xl hover:bg-blue-700"
                  >
                    Create Account
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
