"use client";

import { useState } from "react";
import { User, CreditCard, Upload, Banknote } from "lucide-react";

export default function ProfilePage() {
  const [activeSection, setActiveSection] = useState<
    "personal" | "account" | "wallet"
  >("personal");

  return (
    <div className="max-w-5xl mx-auto p-8 flex min-h-screen bg-gray-50 rounded-lg shadow-lg">
      {/* Sidebar navigation */}
      <nav className="w-64 bg-white rounded-lg shadow-md p-6 flex flex-col gap-4 sticky top-8 self-start">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Profile</h1>
        <button
          onClick={() => setActiveSection("personal")}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-colors ${
            activeSection === "personal"
              ? "bg-blue-600 text-white shadow-md"
              : "text-gray-700 hover:bg-blue-100"
          }`}
          aria-current={activeSection === "personal" ? "page" : undefined}
        >
          <User className="w-5 h-5" />
          Personal Information
        </button>
        <button
          onClick={() => setActiveSection("account")}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-colors ${
            activeSection === "account"
              ? "bg-blue-600 text-white shadow-md"
              : "text-gray-700 hover:bg-blue-100"
          }`}
          aria-current={activeSection === "account" ? "page" : undefined}
        >
          <Banknote className="w-5 h-5" />
          Account Details
        </button>
        <button
          onClick={() => setActiveSection("wallet")}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-colors ${
            activeSection === "wallet"
              ? "bg-blue-600 text-white shadow-md"
              : "text-gray-700 hover:bg-blue-100"
          }`}
          aria-current={activeSection === "wallet" ? "page" : undefined}
        >
          <CreditCard className="w-5 h-5" />
          Wallet Details
        </button>
      </nav>

      {/* Content area */}
      <main className="flex-1 bg-white rounded-lg shadow-md p-8 ml-8">
        {activeSection === "personal" && (
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold flex items-center gap-3 text-gray-900">
              <User className="w-6 h-6 text-blue-600" /> Personal Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  First Name
                </label>
                <input
                  type="text"
                  value="Nikki"
                  readOnly
                  className="mt-1 block w-full rounded-md border border-gray-300 bg-gray-100 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Last Name
                </label>
                <input
                  type="text"
                  value="Kumari"
                  readOnly
                  className="mt-1 block w-full rounded-md border border-gray-300 bg-gray-100 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Date of Birth
                </label>
                <input
                  type="date"
                  value="1995-01-01"
                  readOnly
                  className="mt-1 block w-full rounded-md border border-gray-300 bg-gray-100 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Contact Number
                </label>
                <input
                  type="text"
                  value="+91 1234567890"
                  readOnly
                  className="mt-1 block w-full rounded-md border border-gray-300 bg-gray-100 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  value="nikki@example.com"
                  readOnly
                  className="mt-1 block w-full rounded-md border border-gray-300 bg-gray-100 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Educational Level
              </label>
              <select className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Secondary</option>
                <option>Higher Secondary</option>
                <option>Bachelor's Degree</option>
                <option>Master's Degree</option>
                <option>Doctoral</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <span className="block text-sm font-medium text-gray-700">
                Employment Status
              </span>
              <div className="mt-2 flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="employment" value="yes" />
                  Yes
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="employment" value="no" />
                  No
                </label>
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">
                Upload Documents
              </label>
              <input
                type="file"
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border file:border-gray-300 file:text-sm file:bg-gray-100 file:text-gray-700 cursor-pointer"
              />
              <button className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-5 py-2 text-white font-semibold shadow-md hover:bg-blue-700 transition">
                <Upload className="w-5 h-5" /> Update
              </button>
            </div>
          </section>
        )}

        {activeSection === "account" && (
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold flex items-center gap-3 text-gray-900">
              <Banknote className="w-6 h-6 text-blue-600" /> Account Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Bank Name
                </label>
                <input
                  type="text"
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Account Number
                </label>
                <input
                  type="text"
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Account Holder Name
                </label>
                <input
                  type="text"
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  IFSC / SWIFT Code
                </label>
                <input
                  type="text"
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <button className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-white font-semibold shadow-md hover:bg-blue-700 transition">
              <CreditCard className="w-5 h-5" /> Update Account
            </button>
          </section>
        )}

        {activeSection === "wallet" && (
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold flex items-center gap-3 text-gray-900">
              <CreditCard className="w-6 h-6 text-blue-600" /> Wallet Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Tether Wallet Address
                </label>
                <input
                  type="text"
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  ETH Wallet Address
                </label>
                <input
                  type="text"
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  TRX Wallet Address
                </label>
                <input
                  type="text"
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <button className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-white font-semibold shadow-md hover:bg-blue-700 transition">
              <CreditCard className="w-5 h-5" /> Update Wallet
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
