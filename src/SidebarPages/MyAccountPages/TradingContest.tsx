"use client";

import { useEffect, useState, useRef } from "react";
import {
  ChevronDown,
  RefreshCcw,
  Search,
  TrendingUp,
  TrendingDown,
  Activity,
  DollarSign,
  ChartCandlestickIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import ForexCryptoChart from "../../components/widgets/ForexCryptoChart";

interface Trade {
  account: string;
  symbol: string;
  type: string;
  openTime: string;
  openPrice: number;
  closeTime: string;
  closePrice: number;
  volume: number;
  pnl: number;
  status: string;
}

// Example dummy data
const tradeData: Trade[] = [
  {
    account: "ACC001",
    symbol: "BTCUSD",
    type: "Buy",
    openTime: "2025-09-10 10:00",
    openPrice: 30000,
    closeTime: "2025-09-10 12:00",
    closePrice: 30100,
    volume: 1,
    pnl: 100,
    status: "Closed",
  },
  {
    account: "ACC002",
    symbol: "ETHUSD",
    type: "Sell",
    openTime: "2025-09-10 11:00",
    openPrice: 2000,
    closeTime: "2025-09-10 13:00",
    closePrice: 1980,
    volume: 2,
    pnl: -40,
    status: "Closed",
  },
  {
    account: "ACC003",
    symbol: "GBPUSD",
    type: "Buy",
    openTime: "2025-09-10 14:00",
    openPrice: 1.25,
    closeTime: "2025-09-10 16:00",
    closePrice: 1.252,
    volume: 0.5,
    pnl: 25,
    status: "Closed",
  },
  {
    account: "ACC001",
    symbol: "EURUSD",
    type: "Sell",
    openTime: "2025-09-10 15:00",
    openPrice: 1.095,
    closeTime: "",
    closePrice: 0,
    volume: 1.5,
    pnl: -15,
    status: "Open",
  },
];

export default function TradingContest() {
  const navigate = useNavigate();
  const [updatedTime, setUpdatedTime] = useState(new Date());
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"All" | "Open" | "Closed">("Open");
  const [isRefreshing, setIsRefreshing] = useState(false);

  // filters
  const [symbolFilter, setSymbolFilter] = useState("All Symbols");
  const [accountFilter, setAccountFilter] = useState("All Accounts");
  const [pnlFilter, setPnlFilter] = useState("All P&L");
  const [showFilter, setShowFilter] = useState(false);

  const filterRef = useRef<HTMLDivElement>(null);

  // Auto-refresh time every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => setUpdatedTime(new Date()), 10000);
    return () => clearInterval(interval);
  }, []);

  // Close filter on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        filterRef.current &&
        !filterRef.current.contains(event.target as Node)
      ) {
        setShowFilter(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    setUpdatedTime(new Date());
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  // Filter trades
  const filteredTrades = tradeData
    .filter((trade) => tab === "All" || trade.status === tab)
    .filter(
      (trade) =>
        trade.account.toLowerCase().includes(search.toLowerCase()) ||
        trade.symbol.toLowerCase().includes(search.toLowerCase())
    )
    .filter((trade) =>
      symbolFilter !== "All Symbols" ? trade.symbol === symbolFilter : true
    )
    .filter((trade) =>
      accountFilter !== "All Accounts" ? trade.account === accountFilter : true
    )
    .filter((trade) => {
      if (pnlFilter === "Profitable") return trade.pnl > 0;
      if (pnlFilter === "Loss") return trade.pnl < 0;
      return true;
    });

  // Calculate statistics
  const totalTrades = tradeData.length;
  const profitableTrades = tradeData.filter((trade) => trade.pnl > 0).length;
  const lossTrades = tradeData.filter((trade) => trade.pnl < 0).length;
  const profitablePercent = totalTrades
    ? (profitableTrades / totalTrades) * 100
    : 0;
  const lossPercent = totalTrades ? (lossTrades / totalTrades) * 100 : 0;

  const totalPnl = tradeData.reduce((sum, trade) => sum + trade.pnl, 0);
  const totalInvested = tradeData.reduce(
    (sum, trade) => sum + trade.openPrice * trade.volume,
    0
  );
  const totalPnlPercent = totalInvested ? (totalPnl / totalInvested) * 100 : 0;

  // Pagination
  const itemsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(filteredTrades.length / itemsPerPage);
  const displayedTrades = filteredTrades.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const statsCards = [
    {
      label: "Total Trades",
      value: totalTrades.toString(),
      icon: Activity,
      color: "from-indigo-500 to-indigo-700",
      bgColor: "bg-gradient-to-br from-indigo-600 to-purple-300",
      textColor: "text-blue-600",
    },
    {
      label: "Profitable",
      value: (
        <>
          {profitableTrades}
          <span className="ml-2 text-xs font-normal text-green-600">
            ({profitablePercent.toFixed(2)}%)
          </span>
        </>
      ),
      icon: TrendingUp,
      color: "from-green-600 to-green-700",
      bgColor: "bg-gradient-to-tl from-yellow-100 to-green-500",
      textColor: "text-green-600",
    },
    {
      label: "Loss Trades",
      value: (
        <>
          {lossTrades}
          <span className="ml-2 text-xs font-normal text-red-600">
            ({lossPercent.toFixed(2)}%)
          </span>
        </>
      ),
      icon: TrendingDown,
      color: "from-red-600 to-red-700",
      bgColor: "bg-gradient-to-tl from-red-400 to-pink-300",
      textColor: "text-red-600",
    },
    {
      label: "Total P&L",
      value: (
        <>
          ${totalPnl.toFixed(2)}
          <span
            className={`ml-2 text-xs font-normal ${
              totalPnl >= 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            ({totalPnlPercent.toFixed(2)}%)
          </span>
        </>
      ),
      icon: DollarSign,
      color:
        totalPnl >= 0
          ? "from-green-500 to-green-700"
          : "from-red-500 to-red-600",
      bgColor:
        totalPnl >= 0
          ? "bg-gradient-to-br from-green-400 to-yellow-100"
          : "bg-red-50",
      textColor: totalPnl >= 0 ? "text-green-600" : "text-red-600",
    },
  ];

  const headers = [
    "Account",
    "Symbol",
    "Type",
    "Open Time",
    "Open Price",
    "Close Time",
    "Close Price",
    "Volume",
    "P&L",
    "Status",
  ];

  const displayedHeaders =
    tab === "Open"
      ? headers.filter((h) => h !== "Close Time" && h !== "Close Price")
      : headers;
  return (
    <div className="min-h-screen bg-white p-6">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto space-y-8"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center bg-gradient-to-r from-blue-600 via-sky-300 to-blue-600 py-7 px-6 rounded-2xl shadow-lg"
        >
          <div className="mb-3">
            <div className="flex items-center justify-center w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full">
              <ChartCandlestickIcon className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl text-white font-bold gap-2 ">
              Trading Stats
            </h1>
            <p className="text-lg text-white opacity-90 mt-4">
              View and monitor all your account trades in real-time.
            </p>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {statsCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={i}
                className={`${card.bgColor} p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white text-xl font-medium mb-1">
                      {card.label}
                    </p>
                    <p className={`text-3xl font-bold ${card.textColor}`}>
                      {card.value}
                    </p>
                  </div>
                  <div
                    className={`p-4 rounded-full bg-gradient-to-r ${card.color} shadow-lg`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Main Table Section */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Controls Bar */}
          <div className="p-6 bg-gray-50 border-b border-gray-200">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                {/* Search */}
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search account or symbol..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border-2 border-gray-300 rounded-xl px-4 py-3 pl-12 w-72 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                </div>

                {/* Filter Dropdown */}
                <div className="relative" ref={filterRef}>
                  <button
                    onClick={() => setShowFilter((prev) => !prev)}
                    className="flex bg-blue-600 items-center gap-2 rounded-xl px-6 py-3 hover:bg-blue-700 text-white font-medium transition-all shadow-lg hover:shadow-xl"
                  >
                    <span>Filters</span>
                    <ChevronDown
                      size={20}
                      className={`transition-transform ${showFilter ? "rotate-180" : ""}`}
                    />
                  </button>
                  {showFilter && (
                    <div className="absolute right-0 mt-2 w-64 bg-white border-2 border-gray-100 rounded-xl shadow-2xl z-20 p-4 space-y-4">
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">
                          Symbol
                        </label>
                        <select
                          className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          value={symbolFilter}
                          onChange={(e) => setSymbolFilter(e.target.value)}
                        >
                          <option>All Symbols</option>
                          {[...new Set(tradeData.map((t) => t.symbol))].map(
                            (s) => (
                              <option key={s}>{s}</option>
                            )
                          )}
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">
                          Account
                        </label>
                        <select
                          className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          value={accountFilter}
                          onChange={(e) => setAccountFilter(e.target.value)}
                        >
                          <option>All Accounts</option>
                          {[...new Set(tradeData.map((t) => t.account))].map(
                            (s) => (
                              <option key={s}>{s}</option>
                            )
                          )}
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">
                          P&L
                        </label>
                        <select
                          className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          value={pnlFilter}
                          onChange={(e) => setPnlFilter(e.target.value)}
                        >
                          <option>All P&L</option>
                          <option>Profitable</option>
                          <option>Loss</option>
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Refresh Button and Time */}
              <div className="flex items-center gap-4">
                <button
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  className="flex items-center gap-2 bg-blue-100 hover:bg-blue-200 px-4 py-3 rounded-xl transition-all font-medium text-blue-700 disabled:opacity-50"
                >
                  <RefreshCcw
                    size={18}
                    className={`${isRefreshing ? "animate-spin" : ""}`}
                  />
                  Refresh
                </button>
                <span className="text-gray-500 text-sm font-medium">
                  Updated: {updatedTime.toLocaleTimeString()}
                </span>
              </div>
            </div>
          </div>
          {/* Tabs */}
          <div className="px-6 pt-6 pb-4">
            <div className="flex gap-2">
              {(["Open", "Closed"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all ${
                    tab === t
                      ? "bg-blue-600 text-white shadow-lg"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {t} Trades ({tradeData.filter((tr) => tr.status === t).length}
                  )
                </button>
              ))}
            </div>
          </div>

          {/* Button to go to chart */}
          {/*  <div className="flex justify-end mb-6">
           
            <button
              onClick={() => navigate("/forex-chart")}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Go to Forex Chart
            </button>
          </div>*/}

          {/* Table */}
          <div className="p-8 overflow-x-auto">
            <table className="min-w-100">
              <thead className="bg-gradient-to-r from-blue-50 to-indigo-50">
                <tr>
                  {displayedHeaders.map((head) => (
                    <th
                      key={head}
                      className="w-40 p-6 text-left text-sm font-bold text-gray-700 uppercase tracking-wider"
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {displayedTrades.map((trade, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-5 whitespace-nowrap font-medium text-gray-900">
                      {trade.account}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-bold text-blue-600">
                      {trade.symbol}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          trade.type.toLowerCase() === "buy"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {trade.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                      {trade.openTime}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-semibold">
                      ${trade.openPrice.toLocaleString()}
                    </td>

                    {/* Conditionally render Close Time and Close Price columns */}
                    {tab !== "Open" && (
                      <>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                          {trade.closeTime || "-"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap font-semibold">
                          {trade.closePrice
                            ? `$${trade.closePrice.toLocaleString()}`
                            : "-"}
                        </td>
                      </>
                    )}

                    <td className="px-6 py-4 whitespace-nowrap">
                      {trade.volume}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-bold ${
                          trade.pnl >= 0
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        ${trade.pnl}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                          trade.status === "Open"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {trade.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div className="text-gray-600 text-sm font-medium">
                Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
                {Math.min(currentPage * itemsPerPage, filteredTrades.length)} of{" "}
                {filteredTrades.length} trades
              </div>
              <div className="flex items-center gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="px-4 py-2 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-all"
                >
                  Previous
                </button>
                {[...Array(Math.min(5, totalPages))].map((_, i) => {
                  const pageNum = i + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        currentPage === pageNum
                          ? "bg-blue-600 text-white shadow-lg"
                          : "bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                <button
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  className="px-4 py-2 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-all"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* Quarterly Spectrum Chart */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 mb-6">
          <ForexCryptoChart />
        </div>
      </motion.div>
    </div>
  );
}
