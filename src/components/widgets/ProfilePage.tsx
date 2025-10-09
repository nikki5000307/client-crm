"use client";

import { useState } from "react";
import {
  User,
  CreditCard,
  Upload,
  Banknote,
  Eye,
  CheckCircle,
  XCircle,
} from "lucide-react";

export default function ProfilePage() {
  const [activeSection, setActiveSection] = useState<
    "personal" | "account" | "wallet"
  >("personal");

  // Store uploaded files info
  const [documents, setDocuments] = useState({
    idProof: { file: null as File | null, uploaded: false },
    kycSelfie: { file: null as File | null, uploaded: false },
    addressProof: { file: null as File | null, uploaded: false },
  });

  const handleFileSelect = (
    type: keyof typeof documents,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setDocuments((prev) => ({
        ...prev,
        [type]: { file, uploaded: false },
      }));
    }
  };

  const handleUpload = (type: keyof typeof documents) => {
    if (documents[type].file) {
      setDocuments((prev) => ({
        ...prev,
        [type]: { ...prev[type], uploaded: true },
      }));
      alert(`${type} uploaded successfully!`);
    }
  };

  const handleView = (type: keyof typeof documents) => {
    const doc = documents[type];
    if (doc.file) {
      const url = URL.createObjectURL(doc.file);
      window.open(url, "_blank");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <aside className="lg:w-80 flex-shrink-0">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 sticky top-6 border border-white/20">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                  <User className="w-12 h-12 text-white" />
                </div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Profile
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Manage your information
                </p>
              </div>

              <nav className="space-y-2">
                <button
                  onClick={() => setActiveSection("personal")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    activeSection === "personal"
                      ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/30"
                      : "text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50"
                  }`}
                >
                  <User className="w-5 h-5" />
                  <span>Personal Info</span>
                </button>

                <button
                  onClick={() => setActiveSection("account")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    activeSection === "account"
                      ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/30"
                      : "text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50"
                  }`}
                >
                  <Banknote className="w-5 h-5" />
                  <span>Account Details</span>
                </button>

                <button
                  onClick={() => setActiveSection("wallet")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    activeSection === "wallet"
                      ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/30"
                      : "text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50"
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  <span>Wallet Details</span>
                </button>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20">
            <div className="p-6 lg:p-8">
              {activeSection === "personal" && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-6 border-b border-gray-200">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-md">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">
                        Personal Information
                      </h2>
                      <p className="text-sm text-gray-600">
                        Update your personal details
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        value="Nikki"
                        readOnly
                        className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        value="Kumari"
                        readOnly
                        className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Date of Birth
                      </label>
                      <input
                        type="date"
                        value="1995-01-01"
                        readOnly
                        className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Contact Number
                      </label>
                      <input
                        type="text"
                        value="+91 1234567890"
                        readOnly
                        className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value="nikki@example.com"
                        readOnly
                        className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Educational Level
                    </label>
                    <select className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option>Secondary</option>
                      <option>Higher Secondary</option>
                      <option>Bachelor's Degree</option>
                      <option>Master's Degree</option>
                      <option>Doctoral</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Employment Status
                    </label>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="employment"
                          value="yes"
                          className="w-4 h-4 text-blue-600"
                        />
                        <span className="text-gray-700">Employed</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="employment"
                          value="no"
                          className="w-4 h-4 text-blue-600"
                        />
                        <span className="text-gray-700">Unemployed</span>
                      </label>
                    </div>
                  </div>

                  {/* Document Upload Sections */}
                  <div className="space-y-4 pt-6 border-t border-gray-200">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">
                      Document Verification
                    </h3>

                    {/* ID Proof */}
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-5 border-2 border-blue-100">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <label className="block text-sm font-bold text-gray-900 mb-1">
                            ID Proof (Aadhar, Passport, etc.)
                          </label>
                          <p className="text-xs text-gray-600">
                            Upload a clear copy of your government-issued ID
                          </p>
                        </div>
                        {documents.idProof.uploaded && (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        )}
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <input
                          type="file"
                          onChange={(e) => handleFileSelect("idProof", e)}
                          accept="image/*,.pdf"
                          className="flex-1 text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-600 file:text-white file:font-semibold file:cursor-pointer hover:file:bg-blue-700"
                        />
                        <div className="flex gap-2">
                          {documents.idProof.file && (
                            <button
                              onClick={() => handleView("idProof")}
                              className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-blue-300 text-blue-700 rounded-lg hover:bg-blue-50 transition-all font-semibold"
                            >
                              <Eye className="w-4 h-4" />
                              View
                            </button>
                          )}
                          <button
                            onClick={() => handleUpload("idProof")}
                            disabled={
                              !documents.idProof.file ||
                              documents.idProof.uploaded
                            }
                            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-semibold"
                          >
                            <Upload className="w-4 h-4" />
                            Upload
                          </button>
                        </div>
                      </div>
                      {documents.idProof.file && (
                        <p className="text-sm text-gray-700 mt-2">
                          Selected: {documents.idProof.file.name}
                        </p>
                      )}
                    </div>

                    {/* KYC Selfie */}
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-5 border-2 border-purple-100">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <label className="block text-sm font-bold text-gray-900 mb-1">
                            KYC Verification (Selfie with ID)
                          </label>
                          <p className="text-xs text-gray-600">
                            Take a selfie holding your ID proof
                          </p>
                        </div>
                        {documents.kycSelfie.uploaded && (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        )}
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <input
                          type="file"
                          onChange={(e) => handleFileSelect("kycSelfie", e)}
                          accept="image/*"
                          className="flex-1 text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-purple-600 file:text-white file:font-semibold file:cursor-pointer hover:file:bg-purple-700"
                        />
                        <div className="flex gap-2">
                          {documents.kycSelfie.file && (
                            <button
                              onClick={() => handleView("kycSelfie")}
                              className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-purple-300 text-purple-700 rounded-lg hover:bg-purple-50 transition-all font-semibold"
                            >
                              <Eye className="w-4 h-4" />
                              View
                            </button>
                          )}
                          <button
                            onClick={() => handleUpload("kycSelfie")}
                            disabled={
                              !documents.kycSelfie.file ||
                              documents.kycSelfie.uploaded
                            }
                            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-semibold"
                          >
                            <Upload className="w-4 h-4" />
                            Upload
                          </button>
                        </div>
                      </div>
                      {documents.kycSelfie.file && (
                        <p className="text-sm text-gray-700 mt-2">
                          Selected: {documents.kycSelfie.file.name}
                        </p>
                      )}
                    </div>

                    {/* Address Proof */}
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-100">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <label className="block text-sm font-bold text-gray-900 mb-1">
                            Address Proof
                          </label>
                          <p className="text-xs text-gray-600">
                            Utility bill, bank statement, or rental agreement
                          </p>
                        </div>
                        {documents.addressProof.uploaded && (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        )}
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <input
                          type="file"
                          onChange={(e) => handleFileSelect("addressProof", e)}
                          accept="image/*,.pdf"
                          className="flex-1 text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-green-600 file:text-white file:font-semibold file:cursor-pointer hover:file:bg-green-700"
                        />
                        <div className="flex gap-2">
                          {documents.addressProof.file && (
                            <button
                              onClick={() => handleView("addressProof")}
                              className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-green-300 text-green-700 rounded-lg hover:bg-green-50 transition-all font-semibold"
                            >
                              <Eye className="w-4 h-4" />
                              View
                            </button>
                          )}
                          <button
                            onClick={() => handleUpload("addressProof")}
                            disabled={
                              !documents.addressProof.file ||
                              documents.addressProof.uploaded
                            }
                            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-semibold"
                          >
                            <Upload className="w-4 h-4" />
                            Upload
                          </button>
                        </div>
                      </div>
                      {documents.addressProof.file && (
                        <p className="text-sm text-gray-700 mt-2">
                          Selected: {documents.addressProof.file.name}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {activeSection === "account" && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-6 border-b border-gray-200">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md">
                      <Banknote className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">
                        Account Details
                      </h2>
                      <p className="text-sm text-gray-600">
                        Manage your banking information
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Bank Name
                      </label>
                      <input
                        type="text"
                        placeholder="Enter bank name"
                        className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Account Number
                      </label>
                      <input
                        type="text"
                        placeholder="Enter account number"
                        className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Account Holder Name
                      </label>
                      <input
                        type="text"
                        placeholder="Enter account holder name"
                        className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        IFSC / SWIFT Code
                      </label>
                      <input
                        type="text"
                        placeholder="Enter IFSC/SWIFT code"
                        className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end pt-6 border-t border-gray-200">
                    <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl hover:from-green-700 hover:to-blue-700 transition-all shadow-lg font-semibold">
                      <CreditCard className="w-5 h-5" />
                      Update Account
                    </button>
                  </div>
                </div>
              )}

              {activeSection === "wallet" && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-6 border-b border-gray-200">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-md">
                      <CreditCard className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">
                        Wallet Details
                      </h2>
                      <p className="text-sm text-gray-600">
                        Manage your cryptocurrency wallets
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Tether (USDT) Wallet Address
                      </label>
                      <input
                        type="text"
                        placeholder="Enter USDT wallet address"
                        className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent font-mono text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Ethereum (ETH) Wallet Address
                      </label>
                      <input
                        type="text"
                        placeholder="Enter ETH wallet address"
                        className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent font-mono text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Tron (TRX) Wallet Address
                      </label>
                      <input
                        type="text"
                        placeholder="Enter TRX wallet address"
                        className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent font-mono text-sm"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end pt-6 border-t border-gray-200">
                    <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg font-semibold">
                      <CreditCard className="w-5 h-5" />
                      Update Wallet
                    </button>
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
