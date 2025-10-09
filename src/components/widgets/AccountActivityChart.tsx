"use client";

import React, { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
} from "recharts";
import {
  Calendar,
  RefreshCw,
  TrendingUp,
  Activity,
  BarChart3,
} from "lucide-react";

// Type definitions
interface TransactionData {
  date: string;
  deposit: number;
  withdrawal: number;
  transactions: number;
}

// Generate random transaction data for 90 days
const generateRandomTransactionData = (): TransactionData[] => {
  const data: TransactionData[] = [];
  const now = new Date();
  const startDate = new Date(now);
  startDate.setDate(startDate.getDate() - 90);

  for (let i = 0; i < 90; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);

    const deposit = Math.random() * 1000 + 100;
    const withdrawal = Math.random() * 800 + 50;
    const transactions = Math.random() * 50 + 5;

    data.push({
      date: date.toISOString().split("T")[0],
      deposit: Math.round(deposit * 100) / 100,
      withdrawal: Math.round(withdrawal * 100) / 100,
      transactions: Math.round(transactions * 100) / 100,
    });
  }
  return data;
};

const allTransactionData: TransactionData[] = generateRandomTransactionData();

// ✅ color mapping for tooltip dots
const seriesColors: Record<string, string> = {
  deposit: "#42CAFF",
  withdrawal: "#FD1D1D",
  transactions: "#00873E",
};

const AccountActivityChart: React.FC = () => {
  const [timePeriod, setTimePeriod] = useState<number>(30);
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [chartType, setChartType] = useState<"bar" | "area" | "line">("bar");
  const timeOptions = [7, 14, 30, 60, 90];

  const filteredData = useMemo(() => {
    const now = new Date();
    const startDate = new Date(now);
    startDate.setDate(now.getDate() - timePeriod);

    return allTransactionData.filter((item: TransactionData) => {
      const itemDate = new Date(item.date);
      return itemDate >= startDate;
    });
  }, [timePeriod]);

  const summaryStats = useMemo(() => {
    const totalDeposits = filteredData.reduce(
      (sum, item) => sum + item.deposit,
      0
    );
    const totalWithdrawals = filteredData.reduce(
      (sum, item) => sum + item.withdrawal,
      0
    );
    const totalTransactions = filteredData.reduce(
      (sum, item) => sum + item.transactions,
      0
    );
    const netBalance = totalDeposits - totalWithdrawals;

    return {
      totalDeposits,
      totalWithdrawals,
      totalTransactions,
      netBalance,
    };
  }, [filteredData]);

  // ✅ Updated tooltip with fixed dot colors
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-2xl border border-white/20">
          <p className="font-bold text-gray-800 mb-3 text-lg">
            {new Date(label).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </p>
          {payload.map((entry: any, index: number) => (
            <div
              key={index}
              className="flex items-center justify-between gap-6 mb-2 last:mb-0"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-4 h-4 rounded-full shadow-lg"
                  style={{
                    backgroundColor:
                      seriesColors[
                        entry.dataKey as keyof typeof seriesColors
                      ] || "#999",
                  }}
                />
                <span className="text-sm font-semibold text-gray-700">
                  {entry.name}
                </span>
              </div>
              <span className="text-sm font-bold text-gray-900 bg-gray-100 px-3 py-1 rounded-lg">
                ${entry.value.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const handleRefresh = () => {
    setLastUpdated(new Date());
  };

  const renderChart = () => {
    const commonProps = {
      data: filteredData,
      margin: { top: 20, right: 30, left: 20, bottom: 5 },
    };

    switch (chartType) {
      case "area":
        return (
          <AreaChart {...commonProps}>
            <defs>
              <linearGradient id="depositGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2A7B9B" stopOpacity={0.8} />
                <stop offset="50%" stopColor="#57C785" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#FFE605" stopOpacity={0.2} />
              </linearGradient>
              <linearGradient
                id="withdrawalGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#833AB4" stopOpacity={0.8} />
                <stop offset="50%" stopColor="#FD1D1D" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#FCB045" stopOpacity={0.2} />
              </linearGradient>
              <linearGradient
                id="transactionGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#3A44B4" stopOpacity={0.8} />
                <stop offset="50%" stopColor="#833AB4" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#EA37F0" stopOpacity={0.2} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e0e7ff"
              opacity={0.6}
            />
            <XAxis
              dataKey="date"
              stroke="#6b7280"
              fontSize={12}
              tickFormatter={(value: string) =>
                new Date(value).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }
            />
            <YAxis
              stroke="#6b7280"
              fontSize={12}
              unit="$"
              tickFormatter={(value: number) => `$${value.toFixed(0)}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: "20px" }} />
            <Area
              dataKey="deposit"
              stackId="1"
              stroke={seriesColors.deposit}
              fill="url(#depositGradient)"
              name="Deposits"
            />
            <Area
              dataKey="withdrawal"
              stackId="1"
              stroke={seriesColors.withdrawal}
              fill="url(#withdrawalGradient)"
              name="Withdrawals"
            />
            <Area
              dataKey="transactions"
              stackId="1"
              stroke={seriesColors.transactions}
              fill="url(#transactionGradient)"
              name="Transactions"
            />
          </AreaChart>
        );

      case "line":
        return (
          <LineChart {...commonProps}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e0e7ff"
              opacity={0.6}
            />
            <XAxis
              dataKey="date"
              stroke="#6b7280"
              fontSize={12}
              tickFormatter={(value: string) =>
                new Date(value).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }
            />
            <YAxis
              stroke="#6b7280"
              fontSize={12}
              unit="$"
              tickFormatter={(value: number) => `$${value.toFixed(0)}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: "20px" }} />
            <Line
              dataKey="deposit"
              stroke={seriesColors.deposit}
              strokeWidth={3}
              dot={{ fill: seriesColors.deposit, r: 4 }}
              name="Deposits"
            />
            <Line
              dataKey="withdrawal"
              stroke={seriesColors.withdrawal}
              strokeWidth={3}
              dot={{ fill: seriesColors.withdrawal, r: 4 }}
              name="Withdrawals"
            />
            <Line
              dataKey="transactions"
              stroke={seriesColors.transactions}
              strokeWidth={3}
              dot={{ fill: seriesColors.transactions, r: 4 }}
              name="Transactions"
            />
          </LineChart>
        );

      default:
        return (
          <BarChart {...commonProps}>
            <defs>
              <linearGradient
                id="depositBarGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#42CAFF" stopOpacity={1} />
                <stop offset="50%" stopColor="#3DF288" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#EDDD53" stopOpacity={0.6} />
              </linearGradient>

              <linearGradient
                id="withdrawalBarGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#833AB4" stopOpacity={1} />
                <stop offset="50%" stopColor="#FD1D1D" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#FCB045" stopOpacity={0.6} />
              </linearGradient>

              <linearGradient
                id="transactionBarGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#090979" stopOpacity={1} />
                <stop offset="50%" stopColor="#00D4FF" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#AEFF00" stopOpacity={0.6} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e0e7ff"
              opacity={0.6}
            />
            <XAxis
              dataKey="date"
              stroke="#6b7280"
              fontSize={12}
              tickFormatter={(value: string) =>
                new Date(value).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }
            />
            <YAxis
              stroke="#6b7280"
              fontSize={12}
              unit="$"
              tickFormatter={(value: number) => `${value.toFixed(0)}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: "20px" }} />
            <Bar
              dataKey="deposit"
              fill="url(#depositBarGradient)"
              stroke={seriesColors.deposit}
              name="Deposits"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="withdrawal"
              fill="url(#withdrawalBarGradient)"
              stroke={seriesColors.withdrawal}
              name="Withdrawals"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="transactions"
              fill="url(#transactionBarGradient)"
              stroke={seriesColors.transactions}
              name="Transactions"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Chart Container */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 p-8">
        {/* Header Section */}
        <div className="mb-3">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Account Activity Dashboard
          </h1>
          <p className="text-gray-600 text-sm">
            Monitor your financial transactions and trends
          </p>
        </div>
        {/* Controls Section */}
        <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
          {/* Time Period Dropdown */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="px-6 py-3 border-2 border-gray-200 rounded-xl bg-gradient-to-r from-white to-gray-50 shadow-lg flex justify-between items-center gap-4 hover:shadow-xl transition-all duration-300 min-w-[160px]"
              >
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  <span className="font-semibold">Last {timePeriod} Days</span>
                </div>
                <svg
                  className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {dropdownOpen && (
                <div className="absolute mt-2 w-full bg-white border-2 border-gray-200 rounded-xl shadow-2xl z-20 overflow-hidden">
                  {timeOptions.map((option) => (
                    <div
                      key={option}
                      onClick={() => {
                        setTimePeriod(option);
                        setDropdownOpen(false);
                      }}
                      className={`px-6 py-3 cursor-pointer hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 border-b border-gray-100 last:border-b-0 ${
                        timePeriod === option
                          ? "bg-gradient-to-r from-blue-50 to-indigo-50 font-bold text-blue-600"
                          : "font-medium text-gray-700"
                      }`}
                    >
                      Last {option} Days
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Chart Type Selector */}
            <div className="flex bg-gray-100 rounded-xl p-1 shadow-inner">
              {[
                { type: "bar" as const, label: "Bar", icon: BarChart3 },
                { type: "area" as const, label: "Area", icon: TrendingUp },
                { type: "line" as const, label: "Line", icon: Activity },
              ].map(({ type, label, icon: Icon }) => (
                <button
                  key={type}
                  onClick={() => setChartType(type)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                    chartType === type
                      ? "bg-white shadow-lg text-blue-600"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Refresh Button + Last Update */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleRefresh}
              className="p-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl text-white hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              title="Refresh Data"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
            <div className="text-gray-600 text-sm bg-gray-100 px-4 py-2 rounded-lg">
              <span className="font-medium">Last updated:</span>{" "}
              {lastUpdated.toLocaleTimeString()}
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="h-96 bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-4">
          <ResponsiveContainer width="100%" height="100%">
            {renderChart()}
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AccountActivityChart;
