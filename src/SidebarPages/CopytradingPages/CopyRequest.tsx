"use client";

import { useState } from "react";

export default function CopyRequest() {
  const [selectedAccount, setSelectedAccount] = useState("");
  const [copyType, setCopyType] = useState("");

  // Provided data
  const requests = [
    {
      mt5Account: "250905274",
      accountType: "BASIC",
      updatedAt: "2025-09-10T07:00:13.616Z",
    },
    {
      mt5Account: "250909429",
      accountType: "ECN ACCOUNT",
      updatedAt: "2025-09-10T07:00:13.615Z",
    },
    {
      mt5Account: "250612125",
      accountType: "GOLD",
      updatedAt: "2025-09-03T07:41:20.731Z",
    },
    {
      mt5Account: "250703247",
      accountType: "GOLD",
      updatedAt: "2025-09-03T07:41:20.731Z",
    },
    {
      mt5Account: "250814891",
      accountType: "BASIC",
      updatedAt: "2025-09-03T07:41:20.731Z",
    },
    {
      mt5Account: "250901271",
      accountType: "BASIC",
      updatedAt: "2025-09-03T07:41:20.730Z",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Request submitted for ${selectedAccount} as ${copyType}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-sky-100 to-indigo-200 py-10 px-10">
      <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur-md rounded-2xl shadow-lg p-8">
        {/* Page Heading */}
        <div className="flex justify-start mb-8">
          <h1 className="text-3xl font-bold text-blue-700">
            Submit Copy Request
          </h1>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left: Form Section */}
          <div className="space-y-6">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-xl shadow-md p-6 space-y-6"
            >
              {/* Select Accounts */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Select Account
                </label>
                <select
                  value={selectedAccount}
                  onChange={(e) => setSelectedAccount(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400"
                >
                  <option value="">-- Choose an Account --</option>
                  {requests.map((req, index) => (
                    <option key={index} value={req.mt5Account}>
                      {req.mt5Account} ({req.accountType})
                    </option>
                  ))}
                </select>
                {selectedAccount && (
                  <p className="mt-2 text-sm text-gray-600">
                    Selected: {selectedAccount}
                  </p>
                )}
              </div>

              {/* Select Copy Type */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Select Copy Type *
                </label>
                <select
                  value={copyType}
                  onChange={(e) => setCopyType(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400"
                >
                  <option value="">Choose copy type</option>
                  <option value="Master">Master</option>
                  <option value="Copier">Copier</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-t from-blue-600 to-white text-white px-5 py-3 rounded-lg font-medium hover:bg-indigo-700 shadow-md transition"
              >
                Submit Request
              </button>
            </form>
          </div>

          {/* Right: Recent Requests Table */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Recent Requests
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-indigo-50 text-blue-700">
                    <th className="p-3 text-left">Date & Time</th>
                    <th className="p-3 text-left">Account</th>
                    <th className="p-3 text-left">Copy Type</th>
                    <th className="p-3 text-left">Status</th>
                    <th className="p-3 text-left">Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((req, index) => (
                    <tr
                      key={index}
                      className="border-b hover:bg-gray-50 transition"
                    >
                      <td className="p-3 text-gray-600">
                        {new Date(req.updatedAt).toLocaleString()}
                      </td>
                      <td className="p-3 text-gray-800 font-medium">
                        {req.mt5Account}
                      </td>
                      <td className="p-3 text-gray-600">({req.accountType})</td>
                      <td className="p-3">
                        <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-700">
                          Pending
                        </span>
                      </td>
                      <td className="p-3 text-gray-400 italic">-</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
