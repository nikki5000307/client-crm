import React, { useState } from "react";

interface Withdrawal {
  date: string;
  amount: number;
  method: "Bank Transfer" | "Cryptocurrency Wallet";
  status: "Processing" | "Completed" | "Failed";
  actions: string;
}

interface FormData {
  withdrawalAmount: string;
  withdrawalMethod: "Bank Transfer" | "Cryptocurrency Wallet";
}

const PartnerDashboard: React.FC = () => {
  const [balance, setBalance] = useState<number>(1000.0); // Initial balance

  const [formData, setFormData] = useState<FormData>({
    withdrawalAmount: "",
    withdrawalMethod: "Bank Transfer",
  });

  const [withdrawalHistory, setWithdrawalHistory] = useState<Withdrawal[]>([
    {
      date: "2024-09-10",
      amount: 50.0,
      method: "Bank Transfer",
      status: "Completed",
      actions: "-",
    },
    {
      date: "2024-09-08",
      amount: 120.5,
      method: "Cryptocurrency Wallet",
      status: "Completed",
      actions: "-",
    },
    {
      date: "2024-09-05",
      amount: 75.0,
      method: "Bank Transfer",
      status: "Failed",
      actions: "Retry",
    },
  ]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value as FormData["withdrawalMethod"] | string,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const amount = parseFloat(formData.withdrawalAmount);
    if (isNaN(amount) || amount <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    if (amount > balance) {
      alert("Insufficient balance.");
      return;
    }

    const newWithdrawal: Withdrawal = {
      date: new Date().toISOString().slice(0, 10),
      amount,
      method: formData.withdrawalMethod,
      status: "Processing",
      actions: "Cancel",
    };

    setWithdrawalHistory([newWithdrawal, ...withdrawalHistory]);
    setBalance((prev) => prev - amount); // Deduct balance
    setFormData({ withdrawalAmount: "", withdrawalMethod: "Bank Transfer" });
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* LEFT SECTION */}
        <div className="space-y-6">
          {/* Available Balance */}
          <div className="bg-blue-700 via-purple-5 p-6 rounded-2xl shadow-lg text-white">
            <h2 className="text-xl font-semibold">Available Balance</h2>
            <p className="text-5xl font-bold mt-2">Rs.{balance.toFixed(2)}</p>
          </div>

          {/* Request Withdrawal Form */}
          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Request Withdrawal
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="number"
                id="withdrawalAmount"
                name="withdrawalAmount"
                value={formData.withdrawalAmount}
                onChange={handleInputChange}
                placeholder="Enter amount"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />

              <div className="flex space-x-6 text-gray-700">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="withdrawalMethod"
                    value="Bank Transfer"
                    checked={formData.withdrawalMethod === "Bank Transfer"}
                    onChange={handleInputChange}
                    className="accent-blue-500"
                  />
                  <span>Bank Transfer</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="withdrawalMethod"
                    value="Cryptocurrency Wallet"
                    checked={
                      formData.withdrawalMethod === "Cryptocurrency Wallet"
                    }
                    onChange={handleInputChange}
                    className="accent-blue-500"
                  />
                  <span>Crypto Wallet</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 bg-blue-700 text-white font-semibold rounded-lg shadow-md hover:opacity-90 transition"
              >
                Submit Withdrawal Request
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Withdrawal History
          </h2>
          <div className="overflow-x-auto rounded-lg ">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-blue-200">
                <tr>
                  <th className="px-6 py-3 text-left font-medium text-gray-700 uppercase">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left font-medium text-gray-700 uppercase">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left font-medium text-gray-700 uppercase">
                    Method
                  </th>
                  <th className="px-6 py-3 text-left font-medium text-gray-700 uppercase">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left font-medium text-gray-700 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {withdrawalHistory.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">{item.date}</td>
                    <td className="px-6 py-4">${item.amount.toFixed(2)}</td>
                    <td className="px-6 py-4">{item.method}</td>
                    <td
                      className={`px-6 py-4 font-medium ${
                        item.status === "Completed"
                          ? "text-green-600"
                          : item.status === "Failed"
                            ? "text-red-600"
                            : "text-yellow-600"
                      }`}
                    >
                      {item.status}
                    </td>
                    <td className="px-6 py-4 text-blue-500">{item.actions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerDashboard;
