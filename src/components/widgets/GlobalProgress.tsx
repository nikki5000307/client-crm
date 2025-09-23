"use client";

import { BarChart3, TrendingUp } from "lucide-react";

type Metric = {
  label: string;
  balance: number; // Balance in rupees
  percentage: number; // Calculated percentage based on max balance
  textColor: string;
  barColor: string;
  bgColor: string;
};

// Account balances in rupees
const accountBalances = [
  { label: "Basic Account", balance: 125000 },
  { label: "ECN Account", balance: 89000 },
  { label: "Elite Account", balance: 250000 },
  { label: "Gold Account", balance: 67500 },
  { label: "Platinum Account", balance: 180000 },
];

// Find the maximum balance to calculate percentages
const maxBalance = Math.max(...accountBalances.map((acc) => acc.balance));

const metrics: Metric[] = [
  {
    label: accountBalances[0].label,
    balance: accountBalances[0].balance,
    percentage: Math.round((accountBalances[0].balance / maxBalance) * 100),
    textColor: "text-emerald-600",
    barColor: "bg-gradient-to-r from-emerald-400 to-emerald-600",
    bgColor: "bg-emerald-50",
  },
  {
    label: accountBalances[1].label,
    balance: accountBalances[1].balance,
    percentage: Math.round((accountBalances[1].balance / maxBalance) * 100),
    textColor: "text-blue-600",
    barColor: "bg-gradient-to-r from-blue-400 to-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    label: accountBalances[2].label,
    balance: accountBalances[2].balance,
    percentage: Math.round((accountBalances[2].balance / maxBalance) * 100),
    textColor: "text-orange-600",
    barColor: "bg-gradient-to-r from-orange-400 to-orange-600",
    bgColor: "bg-orange-50",
  },
  {
    label: accountBalances[3].label,
    balance: accountBalances[3].balance,
    percentage: Math.round((accountBalances[3].balance / maxBalance) * 100),
    textColor: "text-rose-600",
    barColor: "bg-gradient-to-r from-rose-400 to-rose-600",
    bgColor: "bg-rose-50",
  },
  {
    label: accountBalances[4].label,
    balance: accountBalances[4].balance,
    percentage: Math.round((accountBalances[4].balance / maxBalance) * 100),
    textColor: "text-violet-600",
    barColor: "bg-gradient-to-r from-violet-400 to-violet-600",
    bgColor: "bg-violet-50",
  },
];

export default function GlobalProgress() {
  const totalBalance = metrics.reduce((sum, metric) => sum + metric.balance, 0);
  const averageBalance = Math.round(totalBalance / metrics.length);

  // Format currency in Indian Rupee format
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 via-white to-slate-100 border border-slate-200 shadow-lg">
        {/* Header Section */}
        <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-blue-100">
              <BarChart3 className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800">
                Account Balance Dashboard
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Portfolio overview with balance comparison across accounts
              </p>
            </div>
          </div>

          {/* Summary Stats */}
        </div>

        {/* Progress Section */}
        <div className="p-6">
          <div className="space-y-6">
            {metrics.map((metric, index) => (
              <div key={metric.label} className="group">
                {/* Account Label and Balance */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-3 h-3 rounded-full ${metric.barColor}`}
                    ></div>
                    <span className="text-base font-semibold text-slate-800 group-hover:text-slate-900 transition-colors">
                      {metric.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className={`text-lg font-bold ${metric.textColor}`}>
                        {formatCurrency(metric.balance)}
                      </div>
                      <div className="text-sm text-slate-600">
                        {metric.percentage}% of highest
                      </div>
                    </div>
                    <div
                      className={`px-2 py-1 rounded-full text-xs font-medium ${metric.bgColor} ${metric.textColor}`}
                    >
                      {metric.percentage === 100
                        ? "Highest"
                        : metric.percentage >= 75
                          ? "High"
                          : metric.percentage >= 50
                            ? "Medium"
                            : "Low"}
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="relative">
                  <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200 shadow-inner">
                    <div
                      className={`h-full rounded-full ${metric.barColor} shadow-sm transition-all duration-700 ease-out group-hover:shadow-md`}
                      style={{
                        width: `${metric.percentage}%`,
                        transition: "width 1s ease-out",
                      }}
                    />
                  </div>

                  {/* Progress indicators */}
                  <div className="absolute top-0 left-0 w-full h-3 flex items-center">
                    <div className="w-1/4 border-r border-white/30 h-full"></div>
                    <div className="w-1/4 border-r border-white/30 h-full"></div>
                    <div className="w-1/4 border-r border-white/30 h-full"></div>
                    <div className="w-1/4 h-full"></div>
                  </div>
                </div>

                {/* Balance comparison indicator */}
                <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                  <span>₹0</span>
                  <div className="flex gap-4">
                    <span>{Math.round((maxBalance * 0.5) / 1000)}k</span>
                  </div>
                  <span>{Math.round(maxBalance / 1000)}k</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
          <p className="text-xs text-slate-500 text-center">
            Last updated: {new Date().toLocaleTimeString()} • Data refreshes
            every 5 minutes
          </p>
        </div>
      </div>
    </div>
  );
}
