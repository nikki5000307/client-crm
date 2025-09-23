"use client";
import { useState } from "react";
import { IndianRupee, Plus, ArrowLeft, Users, Edit, Eye } from "lucide-react";

// ------------------ TYPES ------------------
interface MasterAccount {
  nickname: string;
  accountNumber: string;
  commission: string;
  copiers: number;
}

interface Copier {
  name: string;
  account: string;
  balance: string;
  profit: number;
  commissionPaid: number;
}

// ------------------ MAIN COMPONENT ------------------
export default function MasterPage() {
  const [masters, _setMasters] = useState<MasterAccount[]>([
    {
      nickname: "abc",
      accountNumber: "250703247",
      commission: "10%",
      copiers: 1,
    },
  ]);

  const [view, setView] = useState<
    "list" | "create" | { type: "update"; master: MasterAccount }
  >("list");
  const [expandedMaster, setExpandedMaster] = useState<string | null>(null);

  // Mock copier data
  const copiers: Copier[] = [
    {
      name: "Test User",
      account: "250901271",
      balance: "$400.00",
      profit: 1500,
      commissionPaid: 150,
    },
  ];

  // Summary data
  const summary = {
    totalMasters: masters.length,
    totalCopiers: masters.reduce((acc, m) => acc + m.copiers, 0),
    totalProfit: 50000,
    commissionEarned: 8000,
  };

  // ------------------ FORM PAGE ------------------
  const renderForm = (mode: "create" | "update", master?: MasterAccount) => {
    return (
      <div className="p-6 bg-white rounded-2xl shadow-lg">
        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          <ArrowLeft
            className="cursor-pointer"
            onClick={() => setView("list")}
          />
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {mode === "create"
                ? "Create Master Account"
                : "Update Master Account"}
            </h2>
            <p className="text-gray-600">
              {mode === "create"
                ? "Open a new master trading account."
                : "Update your master trading account settings"}
            </p>
          </div>
        </div>

        {/* Form */}
        <form className="space-y-6">
          {/* Nickname */}
          <div>
            <label className="font-semibold">Your Nickname *</label>
            <input
              type="text"
              defaultValue={mode === "update" ? master?.nickname : ""}
              placeholder="Enter your nickname"
              className="w-full p-3 mt-1 border rounded-xl"
            />
            <p className="text-sm text-gray-500">
              This will be displayed to potential copiers
            </p>
          </div>

          {/* Selected Account */}
          <div>
            <label className="font-semibold">Selected Account *</label>
            <input
              type="text"
              defaultValue={mode === "update" ? master?.accountNumber : ""}
              placeholder="Enter account number"
              className="w-full p-3 mt-1 border rounded-xl"
              disabled={mode === "update"}
            />
            <p className="text-sm text-gray-500">
              Account cannot be changed after creation
            </p>
          </div>

          {/* Commission */}
          <div>
            <label className="font-semibold">Set Commission (%)</label>
            <input
              type="number"
              defaultValue={
                mode === "update" ? master?.commission.replace("%", "") : ""
              }
              placeholder="Enter commission %"
              className="w-full p-3 mt-1 border rounded-xl"
            />
            <p className="text-sm text-gray-500">
              Set the percentage of your Copiers' profit they will pay you
              weekly for copying you.
            </p>
          </div>

          {/* Minimum Investment */}
          <div>
            <label className="font-semibold flex items-center gap-1">
              Minimum Investment Amount (₹)
              <IndianRupee className="w-4 h-4" />
            </label>
            <input
              type="number"
              placeholder="Enter minimum investment"
              className="w-full p-3 mt-1 border rounded-xl"
            />
            <p className="text-sm text-gray-500">
              Set the minimum amount copiers need to invest to follow your
              strategy
            </p>
          </div>

          {/* Public Chat Link */}
          <div>
            <label className="font-semibold">Link to Your Public Chat</label>
            <input
              type="url"
              placeholder="Paste your chat link"
              className="w-full p-3 mt-1 border rounded-xl"
            />
            <p className="text-sm text-gray-500">
              Optional: Share a link where copiers can communicate with you
            </p>
          </div>

          {/* Strategy Description */}
          <div>
            <label className="font-semibold">Strategy Description</label>
            <textarea
              placeholder="Describe your trading approach..."
              maxLength={1000}
              rows={6}
              className="w-full p-3 mt-1 border rounded-xl"
            ></textarea>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4">
            <button
              type="button"
              className="px-5 py-2 border rounded-xl text-gray-700 hover:bg-gray-100"
              onClick={() => setView("list")}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 text-white rounded-xl shadow-md"
            >
              {mode === "create" ? "Create Master" : "Update Master"}
            </button>
          </div>
        </form>
      </div>
    );
  };

  // ------------------ MAIN LIST ------------------
  const renderList = () => (
    <div className="grid grid-cols-12 gap-6">
      {/* Left - Summary Cards */}
      <div className="col-span-4 space-y-4">
        <SummaryCard title="Total Masters" value={summary.totalMasters} />
        <SummaryCard title="Total Copiers" value={summary.totalCopiers} />
        <SummaryCard
          title="Total Profit"
          value={`₹${summary.totalProfit.toLocaleString("en-IN")}`}
        />
        <SummaryCard
          title="Commission Earned"
          value={`₹${summary.commissionEarned.toLocaleString("en-IN")}`}
        />
      </div>

      {/* Right - Table */}
      <div className="col-span-8">
        <div className="flex justify-between items-center mb-4">
          <button
            onClick={() => setView("create")}
            className="px-4 py-2 bg-blue-700 text-white rounded-xl shadow-md flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Create Master Account
          </button>
        </div>
        +
        <div className="overflow-x-auto rounded-xl shadow-md border border-gray-200 bg-white">
          <h2 className="text-xl mt-1 px-3 py-2 font-semibold text-gray-800">
            Your Master Accounts
          </h2>
          <table className="w-full text-left">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-2">Nickname</th>
                <th className="px-4 py-2">Account Number</th>
                <th className="px-4 py-2">Commission</th>
                <th className="px-4 py-2">Copiers</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {masters.map((master) => (
                <>
                  <tr
                    key={master.accountNumber}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="px-4 py-2">{master.nickname}</td>
                    <td className="px-4 py-2">{master.accountNumber}</td>
                    <td className="px-4 py-2">{master.commission}</td>
                    <td className="px-4 py-2">{master.copiers}</td>
                    <td className="px-4 py-2 flex gap-3">
                      <button
                        className="px-3 py-1 bg-yellow-400 hover:bg-yellow-500 text-white rounded-lg flex items-center gap-1"
                        onClick={() =>
                          setView({ type: "update", master: master })
                        }
                      >
                        <Edit className="w-4 h-4" />
                        Update
                      </button>
                      <button
                        className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg flex items-center gap-1"
                        onClick={() =>
                          setExpandedMaster(
                            expandedMaster === master.accountNumber
                              ? null
                              : master.accountNumber
                          )
                        }
                      >
                        <Eye className="w-4 h-4" />
                        View Copiers
                      </button>
                    </td>
                  </tr>

                  {/* Copiers Table */}
                  {expandedMaster === master.accountNumber && (
                    <tr>
                      <td colSpan={5} className="bg-gray-50 p-4">
                        <h3 className="font-semibold mb-2 flex items-center gap-2">
                          <Users className="w-4 h-4" /> Copier Details
                        </h3>
                        {copiers.length === 0 ? (
                          <p className="text-sm text-gray-600">None</p>
                        ) : (
                          <table className="w-full text-left border mt-2 bg-white rounded-xl">
                            <thead className="bg-gray-100">
                              <tr>
                                <th className="px-3 py-2">Name</th>
                                <th className="px-3 py-2">Account</th>
                                <th className="px-3 py-2">Balance</th>
                                <th className="px-3 py-2">Profit (₹)</th>
                                <th className="px-3 py-2">
                                  Commission Paid (₹)
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {copiers.map((c, idx) => (
                                <tr key={idx} className="border-t">
                                  <td className="px-3 py-2">{c.name}</td>
                                  <td className="px-3 py-2">{c.account}</td>
                                  <td className="px-3 py-2">{c.balance}</td>
                                  <td className="px-3 py-2">₹{c.profit}</td>
                                  <td className="px-3 py-2">
                                    ₹{c.commissionPaid}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        )}
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Page Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Master Accounts</h1>
        <p className="text-gray-600">
          Manage your master trading accounts and view copier performance.
        </p>
      </div>

      {view === "list"
        ? renderList()
        : typeof view === "string"
          ? renderForm(view)
          : renderForm("update", view.master)}
    </div>
  );
}

// ------------------ REUSABLE SUMMARY CARD ------------------
function SummaryCard({
  title,
  value,
}: {
  title: string;
  value: string | number;
}) {
  return (
    <div className="bg-white shadow-md rounded-2xl p-4">
      <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}
