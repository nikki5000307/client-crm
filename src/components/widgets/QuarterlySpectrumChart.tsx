import React, { useState, useMemo } from "react";
import {
  BarChart3,
  Calendar,
  Clock,
  TrendingUp,
  TrendingDown,
  Filter,
  ArrowRight,
  Trophy,
  Target,
  DollarSign,
  Activity,
} from "lucide-react";

// Define types for better TypeScript support
interface TradeData {
  id: number;
  symbol: string;
  openPrice: number;
  closePrice: number;
  highPrice: number;
  lowPrice: number;
  volume: number;
  date: string;
  time: string;
  status: "profit" | "loss";
}

// Sample trading data
const tradingData: TradeData[] = [
  {
    id: 1,
    symbol: "RELIANCE",
    openPrice: 2450.5,
    closePrice: 2487.25,
    highPrice: 2495.8,
    lowPrice: 2442.1,
    volume: 125000,
    date: "2025-01-15",
    time: "09:30:00",
    status: "profit",
  },
  {
    id: 2,
    symbol: "TCS",
    openPrice: 3650.0,
    closePrice: 3598.75,
    highPrice: 3662.4,
    lowPrice: 3585.2,
    volume: 89000,
    date: "2025-01-15",
    time: "10:15:00",
    status: "loss",
  },
  {
    id: 3,
    symbol: "HDFC",
    openPrice: 1580.2,
    closePrice: 1625.8,
    highPrice: 1635.5,
    lowPrice: 1575.1,
    volume: 156000,
    date: "2025-01-16",
    time: "11:45:00",
    status: "profit",
  },
  {
    id: 4,
    symbol: "INFY",
    openPrice: 1780.5,
    closePrice: 1765.3,
    highPrice: 1789.2,
    lowPrice: 1758.4,
    volume: 98000,
    date: "2025-01-16",
    time: "14:20:00",
    status: "loss",
  },
  {
    id: 5,
    symbol: "ICICIBANK",
    openPrice: 1125.75,
    closePrice: 1142.9,
    highPrice: 1148.6,
    lowPrice: 1118.3,
    volume: 203000,
    date: "2025-01-17",
    time: "12:30:00",
    status: "profit",
  },
  {
    id: 6,
    symbol: "WIPRO",
    openPrice: 425.8,
    closePrice: 419.45,
    highPrice: 428.9,
    lowPrice: 416.2,
    volume: 78000,
    date: "2025-01-17",
    time: "13:45:00",
    status: "loss",
  },
];

const TradingBarChart: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<"chart" | "contest">("chart");

  // Filter data based on selected date and time
  const filteredData: TradeData[] = useMemo(() => {
    let filtered: TradeData[] = tradingData;

    if (selectedDate) {
      filtered = filtered.filter(
        (trade: TradeData) => trade.date === selectedDate
      );
    }

    if (selectedTime) {
      filtered = filtered.filter((trade: TradeData) =>
        trade.time.startsWith(selectedTime.slice(0, 2))
      );
    }

    return filtered;
  }, [selectedDate, selectedTime]);

  // Calculate chart dimensions
  const maxPrice: number = Math.max(
    ...filteredData.flatMap((trade: TradeData) => [
      trade.openPrice,
      trade.closePrice,
      trade.highPrice,
    ])
  );
  const minPrice: number = Math.min(
    ...filteredData.flatMap((trade: TradeData) => [
      trade.openPrice,
      trade.closePrice,
      trade.lowPrice,
    ])
  );
  const priceRange: number = maxPrice - minPrice;

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const getBarHeight = (price: number): number => {
    return ((price - minPrice) / priceRange) * 200; // Max height of 200px
  };

  const calculateProfitLoss = (
    open: number,
    close: number
  ): { amount: number; percentage: string } => {
    const diff = close - open;
    const percentage = ((diff / open) * 100).toFixed(2);
    return { amount: diff, percentage };
  };

  const clearFilters = () => {
    setSelectedDate("");
    setSelectedTime("");
  };

  if (currentView === "contest") {
    return (
      <TradingContestPage
        tradingData={filteredData}
        onBack={() => setCurrentView("chart")}
      />
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-100 rounded-2xl p-6 mb-6 border border-blue-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-500 rounded-xl">
              <BarChart3 className="h-3 w-3 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800">
                Trading Performance Chart
              </h3>
              <p className="text-slate-600 text-sm">
                Open vs Close price analysis with profit/loss indicators
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              <Filter className="h-4 w-4" />
              Filters
            </button>

            <button
              onClick={() => setCurrentView("contest")}
              className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg"
            >
              <Trophy className="h-4 w-4" />
              View all
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-slate-200">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-slate-500" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-3 py-1 border border-slate-300 rounded-md text-sm"
              />
            </div>

            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-slate-500" />
              <input
                type="time"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="px-3 py-1 border border-slate-300 rounded-md text-sm"
              />
            </div>

            <button
              onClick={clearFilters}
              className="px-3 py-1 text-sm bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
            >
              Clear All
            </button>

            <div className="ml-auto text-sm text-slate-600">
              Showing {filteredData.length} trades
            </div>
          </div>
        )}
      </div>

      {/* Chart Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
        {/* Chart Header */}
        <div className="p-4 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-800">
              Price Movement Analysis
            </h3>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gradient-to-r from-blue-400 to-blue-600 rounded"></div>
                <span className="text-sm text-slate-600">Open Price</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded"></div>
                <span className="text-sm text-slate-600">
                  Close Price (Profit)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gradient-to-r from-red-400 to-red-600 rounded"></div>
                <span className="text-sm text-slate-600">
                  Close Price (Loss)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="p-6">
          {filteredData.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No trades found for the selected filters</p>
            </div>
          ) : (
            <div className="flex items-end justify-center gap-8 min-h-[300px] overflow-x-auto pb-4">
              {filteredData.map((trade: TradeData, index: number) => {
                const profitLoss = calculateProfitLoss(
                  trade.openPrice,
                  trade.closePrice
                );
                const isProfit = profitLoss.amount >= 0;

                return (
                  <div
                    key={trade.id}
                    className="flex flex-col items-center min-w-[120px] group"
                  >
                    {/* Price labels */}
                    <div className="mb-2 text-center space-y-1">
                      <div className="text-xs font-medium text-slate-600">
                        High: {formatCurrency(trade.highPrice)}
                      </div>
                      <div
                        className={`text-sm font-bold ${isProfit ? "text-emerald-600" : "text-red-600"}`}
                      >
                        {isProfit ? "+" : ""}
                        {profitLoss.percentage}%
                      </div>
                    </div>

                    {/* Bar container */}
                    <div className="relative flex gap-2 mb-4">
                      {/* Open Price Bar */}
                      <div className="flex flex-col items-center">
                        <div
                          className="w-8 bg-gradient-to-t from-blue-400 to-blue-600 rounded-t-sm shadow-sm group-hover:shadow-md transition-all duration-300"
                          style={{
                            height: `${getBarHeight(trade.openPrice)}px`,
                          }}
                        />
                        <div className="text-xs text-slate-600 mt-1 transform -rotate-45 origin-top">
                          {formatCurrency(trade.openPrice)}
                        </div>
                      </div>

                      {/* Close Price Bar */}
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-8 rounded-t-sm shadow-sm group-hover:shadow-md transition-all duration-300 ${
                            isProfit
                              ? "bg-gradient-to-t from-emerald-400 to-emerald-600"
                              : "bg-gradient-to-t from-red-400 to-red-600"
                          }`}
                          style={{
                            height: `${getBarHeight(trade.closePrice)}px`,
                          }}
                        />
                        <div className="text-xs text-slate-600 mt-1 transform -rotate-45 origin-top">
                          {formatCurrency(trade.closePrice)}
                        </div>
                      </div>

                      {/* Status indicator */}
                      <div
                        className={`absolute -top-8 left-1/2 transform -translate-x-1/2 ${
                          isProfit ? "text-emerald-600" : "text-red-600"
                        }`}
                      >
                        {isProfit ? (
                          <TrendingUp className="h-4 w-4" />
                        ) : (
                          <TrendingDown className="h-4 w-4" />
                        )}
                      </div>
                    </div>

                    {/* Trade info */}
                    <div className="text-center space-y-1">
                      <div className="font-semibold text-slate-800 text-sm">
                        {trade.symbol}
                      </div>
                      <div className="text-xs text-slate-500">{trade.date}</div>
                      <div className="text-xs text-slate-500">{trade.time}</div>
                      <div className="text-xs text-slate-600">
                        Vol: {trade.volume.toLocaleString()}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Summary Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200">
          <div className="grid grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-sm text-slate-600">Total Trades</div>
              <div className="text-lg font-bold text-slate-800">
                {filteredData.length}
              </div>
            </div>
            <div>
              <div className="text-sm text-slate-600">Profitable</div>
              <div className="text-lg font-bold text-emerald-600">
                {
                  filteredData.filter((trade) => trade.status === "profit")
                    .length
                }
              </div>
            </div>
            <div>
              <div className="text-sm text-slate-600">Loss Making</div>
              <div className="text-lg font-bold text-red-600">
                {filteredData.filter((trade) => trade.status === "loss").length}
              </div>
            </div>
            <div>
              <div className="text-sm text-slate-600">Success Rate</div>
              <div className="text-lg font-bold text-blue-600">
                {filteredData.length > 0
                  ? Math.round(
                      (filteredData.filter((trade) => trade.status === "profit")
                        .length /
                        filteredData.length) *
                        100
                    )
                  : 0}
                %
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Trading Contest Page Component
const TradingContestPage: React.FC<{
  tradingData: TradeData[];
  onBack: () => void;
}> = ({ tradingData, onBack }) => {
  const [selectedTrade, setSelectedTrade] = useState<TradeData | null>(null);

  const totalTrades: number = tradingData.length;
  const profitableTrades: number = tradingData.filter(
    (trade: TradeData) => trade.status === "profit"
  ).length;
  const totalVolume: number = tradingData.reduce(
    (sum: number, trade: TradeData) => sum + trade.volume,
    0
  );
  const totalPnL: number = tradingData.reduce(
    (sum: number, trade: TradeData) => {
      const pnl = trade.closePrice - trade.openPrice;
      return sum + pnl * (trade.volume / 100); // Assuming volume is in shares
    },
    0
  );

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <ArrowRight className="h-5 w-5 transform rotate-180" />
        </button>
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl">
            <Trophy className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Trading Contest Dashboard
            </h1>
            <p className="text-slate-600">
              Comprehensive analysis and detailed trade information
            </p>
          </div>
        </div>
      </div>

      {/* Contest Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <Target className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-blue-800">
              {totalTrades}
            </span>
          </div>
          <h3 className="font-semibold text-blue-800">Total Trades</h3>
          <p className="text-sm text-blue-600">Executed positions</p>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-xl border border-emerald-200">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="h-8 w-8 text-emerald-600" />
            <span className="text-2xl font-bold text-emerald-800">
              {profitableTrades}
            </span>
          </div>
          <h3 className="font-semibold text-emerald-800">Winning Trades</h3>
          <p className="text-sm text-emerald-600">
            {totalTrades > 0
              ? Math.round((profitableTrades / totalTrades) * 100)
              : 0}
            % success rate
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <Activity className="h-8 w-8 text-purple-600" />
            <span className="text-xl font-bold text-purple-800">
              {totalVolume.toLocaleString()}
            </span>
          </div>
          <h3 className="font-semibold text-purple-800">Total Volume</h3>
          <p className="text-sm text-purple-600">Shares traded</p>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl border border-orange-200">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="h-8 w-8 text-orange-600" />
            <span
              className={`text-xl font-bold ${totalPnL >= 0 ? "text-emerald-800" : "text-red-800"}`}
            >
              {formatCurrency(totalPnL)}
            </span>
          </div>
          <h3 className="font-semibold text-orange-800">Total P&L</h3>
          <p className="text-sm text-orange-600">Net profit/loss</p>
        </div>
      </div>

      {/* Detailed Trade Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
        <div className="p-6 border-b border-slate-200 bg-slate-50">
          <h3 className="text-xl font-semibold text-slate-800">
            Detailed Trade Analysis
          </h3>
          <p className="text-slate-600 mt-1">
            Complete breakdown of all trading positions
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                  Symbol
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                  Date & Time
                </th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">
                  Open Price
                </th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">
                  Close Price
                </th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">
                  High/Low
                </th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">
                  Volume
                </th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">
                  P&L
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {tradingData.map((trade: TradeData) => {
                const pnl = trade.closePrice - trade.openPrice;
                const pnlPercentage = ((pnl / trade.openPrice) * 100).toFixed(
                  2
                );

                return (
                  <tr
                    key={trade.id}
                    className="hover:bg-slate-50 transition-colors cursor-pointer"
                    onClick={() =>
                      setSelectedTrade(
                        selectedTrade?.id === trade.id ? null : trade
                      )
                    }
                  >
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-800">
                        {trade.symbol}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-slate-600">{trade.date}</div>
                      <div className="text-xs text-slate-500">{trade.time}</div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="font-medium text-slate-800">
                        {formatCurrency(trade.openPrice)}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="font-medium text-slate-800">
                        {formatCurrency(trade.closePrice)}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="text-sm text-emerald-600">
                        {formatCurrency(trade.highPrice)}
                      </div>
                      <div className="text-sm text-red-600">
                        {formatCurrency(trade.lowPrice)}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="text-sm text-slate-600">
                        {trade.volume.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div
                        className={`font-semibold ${pnl >= 0 ? "text-emerald-600" : "text-red-600"}`}
                      >
                        {pnl >= 0 ? "+" : ""}
                        {formatCurrency(pnl)}
                      </div>
                      <div
                        className={`text-xs ${pnl >= 0 ? "text-emerald-500" : "text-red-500"}`}
                      >
                        {pnl >= 0 ? "+" : ""}
                        {pnlPercentage}%
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          trade.status === "profit"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {trade.status === "profit" ? (
                          <TrendingUp className="h-3 w-3 mr-1" />
                        ) : (
                          <TrendingDown className="h-3 w-3 mr-1" />
                        )}
                        {trade.status === "profit" ? "Profit" : "Loss"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Expanded Trade Details */}
        {selectedTrade && (
          <div className="border-t border-slate-200 p-6 bg-slate-50">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">
              Detailed Analysis - {selectedTrade.symbol}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <h5 className="font-medium text-slate-700">Price Movement</h5>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">
                      Opening Price:
                    </span>
                    <span className="text-sm font-medium">
                      {formatCurrency(selectedTrade.openPrice)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">
                      Closing Price:
                    </span>
                    <span className="text-sm font-medium">
                      {formatCurrency(selectedTrade.closePrice)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">Day High:</span>
                    <span className="text-sm font-medium text-emerald-600">
                      {formatCurrency(selectedTrade.highPrice)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">Day Low:</span>
                    <span className="text-sm font-medium text-red-600">
                      {formatCurrency(selectedTrade.lowPrice)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h5 className="font-medium text-slate-700">Trading Details</h5>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">Volume:</span>
                    <span className="text-sm font-medium">
                      {selectedTrade.volume.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">Trade Date:</span>
                    <span className="text-sm font-medium">
                      {selectedTrade.date}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">Trade Time:</span>
                    <span className="text-sm font-medium">
                      {selectedTrade.time}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h5 className="font-medium text-slate-700">
                  Performance Metrics
                </h5>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">P&L Amount:</span>
                    <span
                      className={`text-sm font-medium ${selectedTrade.status === "profit" ? "text-emerald-600" : "text-red-600"}`}
                    >
                      {formatCurrency(
                        selectedTrade.closePrice - selectedTrade.openPrice
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">
                      P&L Percentage:
                    </span>
                    <span
                      className={`text-sm font-medium ${selectedTrade.status === "profit" ? "text-emerald-600" : "text-red-600"}`}
                    >
                      {(
                        ((selectedTrade.closePrice - selectedTrade.openPrice) /
                          selectedTrade.openPrice) *
                        100
                      ).toFixed(2)}
                      %
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600">Price Range:</span>
                    <span className="text-sm font-medium">
                      {formatCurrency(
                        selectedTrade.highPrice - selectedTrade.lowPrice
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TradingBarChart;
