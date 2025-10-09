"use client";
import { useState, useMemo, useRef, useEffect } from "react";
import {
  Line,
  Area,
  Bar,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Calendar, RefreshCw, BarChart3 } from "lucide-react";
import { useNavigate } from "react-router-dom";
// --- Type Definitions ---
interface PriceData {
  date: string;
  timestamp: number;
  [key: string]: string | number;
}
interface Instrument {
  key: string;
  name: string;
  openColor: string;
  closeColor: string;
}
interface LineToDisplay {
  key: string;
  name: string;
  color: string;
}
interface TooltipEntry {
  color: string;
  dataKey: string;
  value: number;
}
interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string;
}
interface CustomDateRange {
  start: string;
  end: string;
}

// --- Data Generation ---
const generateRandomPriceData = (
  symbol: string,
  basePrice: number,
  volatility: number = 0.02
): PriceData[] => {
  const data: PriceData[] = [];
  const now = new Date();
  let currentPrice = basePrice;

  for (let i = 180; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const trendFactor = (Math.random() - 0.48) * 0.002;
    const volatilityFactor = (Math.random() - 0.5) * volatility;
    const seasonalFactor = Math.sin(i * 0.05) * 0.005;

    currentPrice =
      currentPrice * (1 + trendFactor + volatilityFactor + seasonalFactor);

    const gapFactor = (Math.random() - 0.5) * volatility * 0.3;
    const openPrice = currentPrice * (1 + gapFactor);
    const intradayMovement = (Math.random() - 0.5) * volatility * 0.7;
    const closePrice = openPrice * (1 + intradayMovement);
    currentPrice = closePrice;

    const decimals = symbol === "BTCUSD" ? 0 : symbol.includes("XAG") ? 2 : 4;

    data.push({
      date: date.toISOString().split("T")[0],
      timestamp: date.getTime(),
      [`${symbol}_open`]: parseFloat(Math.abs(openPrice).toFixed(decimals)),
      [`${symbol}_close`]: parseFloat(Math.abs(closePrice).toFixed(decimals)),
    });
  }
  return data;
};

// --- Sample Data ---
const audusdData = generateRandomPriceData("AUDUSD", 0.675, 0.025);
const xagusdData = generateRandomPriceData("XAGUSD", 31.25, 0.045);
const btcusdData = generateRandomPriceData("BTCUSD", 43500, 0.06);
const xauusdData = generateRandomPriceData("XAUUSD", 2032, 0.035);
const eurusdData = generateRandomPriceData("EURUSD", 1.085, 0.02);
const gbpusdData = generateRandomPriceData("GBPUSD", 1.265, 0.03);
const usdjpyData = generateRandomPriceData("USDJPY", 148.5, 0.025);
const ethusdData = generateRandomPriceData("ETHUSD", 2650, 0.055);

const allData: PriceData[] = audusdData.map(
  (item: PriceData, index: number) => ({
    ...item,
    XAGUSD_open: xagusdData[index].XAGUSD_open,
    XAGUSD_close: xagusdData[index].XAGUSD_close,
    BTCUSD_open: btcusdData[index].BTCUSD_open,
    BTCUSD_close: btcusdData[index].BTCUSD_close,
    XAUUSD_open: xauusdData[index].XAUUSD_open,
    XAUUSD_close: xauusdData[index].XAUUSD_close,
    EURUSD_open: eurusdData[index].EURUSD_open,
    EURUSD_close: eurusdData[index].EURUSD_close,
    GBPUSD_open: gbpusdData[index].GBPUSD_open,
    GBPUSD_close: gbpusdData[index].GBPUSD_close,
    USDJPY_open: usdjpyData[index].USDJPY_open,
    USDJPY_close: usdjpyData[index].USDJPY_close,
    ETHUSD_open: ethusdData[index].ETHUSD_open,
    ETHUSD_close: ethusdData[index].ETHUSD_close,
  })
);

const ForexCryptoChart: React.FC = () => {
  const [timeFilter, setTimeFilter] = useState<string>("Today");
  const [customDateRange, setCustomDateRange] = useState<CustomDateRange>({
    start: "",
    end: "",
  });
  const [chartType, setChartType] = useState<"line" | "area" | "bar">("line");
  const [selectedSymbols, setSelectedSymbols] = useState<string[]>(["ALL"]);
  const [isLive, setIsLive] = useState(false);

  // Separate dropdown states
  const [symbolDropdownOpen, setSymbolDropdownOpen] = useState(false);
  const [timeDropdownOpen, setTimeDropdownOpen] = useState(false);
  const [chartTypeDropdownOpen, setChartTypeDropdownOpen] = useState(false);

  // Refs for click outside functionality
  const symbolDropdownRef = useRef<HTMLDivElement>(null);
  const timeDropdownRef = useRef<HTMLDivElement>(null);
  const chartTypeDropdownRef = useRef<HTMLDivElement>(null);

  const instruments: Instrument[] = [
    {
      key: "AUDUSD",
      name: "AUDUSD",
      openColor: "#3B82F6",
      closeColor: "#1E40AF",
    },
    {
      key: "XAGUSD",
      name: "XAGUSD",
      openColor: "#8B5CF6",
      closeColor: "#6D28D9",
    },
    {
      key: "BTCUSD",
      name: "BTCUSD",
      openColor: "#F59E0B",
      closeColor: "#D97706",
    },
    {
      key: "XAUUSD",
      name: "XAUUSD",
      openColor: "#EF4444",
      closeColor: "#DC2626",
    },
    {
      key: "EURUSD",
      name: "EURUSD",
      openColor: "#10B981",
      closeColor: "#059669",
    },
    {
      key: "GBPUSD",
      name: "GBPUSD",
      openColor: "#F97316",
      closeColor: "#EA580C",
    },
    {
      key: "USDJPY",
      name: "USDJPY",
      openColor: "#06B6D4",
      closeColor: "#0891B2",
    },
    {
      key: "ETHUSD",
      name: "ETHUSD",
      openColor: "#84CC16",
      closeColor: "#65A30D",
    },
  ];

  // Click outside functionality
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        symbolDropdownRef.current &&
        !symbolDropdownRef.current.contains(event.target as Node)
      ) {
        setSymbolDropdownOpen(false);
      }
      if (
        timeDropdownRef.current &&
        !timeDropdownRef.current.contains(event.target as Node)
      ) {
        setTimeDropdownOpen(false);
      }
      if (
        chartTypeDropdownRef.current &&
        !chartTypeDropdownRef.current.contains(event.target as Node)
      ) {
        setChartTypeDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Live data effect for Last 7 Days filter
  useEffect(() => {
    if (timeFilter === "Today") {
      setIsLive(true);
      const interval = setInterval(() => {
        // This would refresh data in a real implementation
      }, 5000);
      return () => clearInterval(interval);
    } else {
      setIsLive(false);
    }
  }, [timeFilter]);

  const filteredData = useMemo(() => {
    const now = new Date();
    let startDate: Date;

    switch (timeFilter) {
      case "Today":
        startDate = new Date(now);
        startDate.setDate(startDate.getDate() - 7);
        break;
      case "Last 7 Days":
        startDate = new Date(now);
        startDate.setDate(startDate.getDate() - 7);
        break;
      case "Last 14 Days":
        startDate = new Date(now);
        startDate.setDate(startDate.getDate() - 14);
        break;
      case "Last 30 Days":
        startDate = new Date(now);
        startDate.setDate(startDate.getDate() - 30);
        break;
      case "Last 60 Days":
        startDate = new Date(now);
        startDate.setDate(startDate.getDate() - 60);
        break;
      case "Last 90 Days":
        startDate = new Date(now);
        startDate.setDate(startDate.getDate() - 90);
        break;
      case "CUSTOM":
        if (customDateRange.start && customDateRange.end) {
          return allData.filter(
            (item) =>
              item.date >= customDateRange.start &&
              item.date <= customDateRange.end
          );
        }
        return allData;
      default:
        return allData;
    }

    return allData.filter((item) => new Date(item.date) >= startDate);
  }, [timeFilter, customDateRange]);

  const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/95 backdrop-blur-sm p-4 rounded-lg shadow-xl border border-gray-200">
          <p className="font-semibold text-gray-800 mb-2">
            {new Date(label as string).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </p>
          {payload.map((entry, index) => {
            const isOpen = entry.dataKey.includes("_open");
            const symbol = entry.dataKey
              .replace("_open", "")
              .replace("_close", "");
            const priceType = isOpen ? "Open" : "Close";
            const formatPrice = (value: number, sym: string) => {
              if (sym === "BTCUSD" || sym === "ETHUSD")
                return `$${value.toLocaleString()}`;
              if (sym === "XAUUSD" || sym === "XAGUSD")
                return `$${value.toFixed(2)}`;
              if (sym === "USDJPY") return value.toFixed(2);
              return value.toFixed(4);
            };
            return (
              <div
                key={index}
                className="flex items-center justify-between gap-4 mb-1"
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-sm font-medium text-gray-700">
                    {symbol} {priceType}
                  </span>
                </div>
                <span className="text-sm font-bold text-gray-900">
                  {formatPrice(entry.value, symbol)}
                </span>
              </div>
            );
          })}
        </div>
      );
    }
    return null;
  };

  const getLinesToDisplay = (): LineToDisplay[] => {
    if (selectedSymbols.includes("ALL")) {
      return instruments.map((i) => ({
        key: `${i.key}_close`,
        name: `${i.name} Close`,
        color: i.closeColor,
      }));
    } else {
      const lines: LineToDisplay[] = [];
      selectedSymbols.forEach((symbol) => {
        const instrument = instruments.find((i) => i.key === symbol);
        if (instrument) {
          lines.push({
            key: `${symbol}_open`,
            name: `${symbol} Open`,
            color: instrument.openColor,
          });
          lines.push({
            key: `${symbol}_close`,
            name: `${symbol} Close`,
            color: instrument.closeColor,
          });
        }
      });
      return lines;
    }
  };

  const navigate = useNavigate();

  const handleSymbolChange = (symbol: string) => {
    if (symbol === "ALL") {
      setSelectedSymbols(["ALL"]);
    } else {
      setSelectedSymbols((prev) => {
        const newSelection = prev.filter((s) => s !== "ALL");
        if (newSelection.includes(symbol)) {
          const filtered = newSelection.filter((s) => s !== symbol);
          return filtered.length === 0 ? ["ALL"] : filtered;
        } else {
          return [...newSelection, symbol];
        }
      });
    }
  };

  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const handleRefresh = () => {
    setLastUpdated(new Date());
  };

  return (
    <div className="">
      <style>{`
        .glowing-chart .recharts-line-curve {
          stroke-width: 3;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        ${getLinesToDisplay()
          .map(
            (line) => `
          .glowing-chart .recharts-line-curve[stroke="${line.color}"] {
            filter: drop-shadow(0 0 6px ${line.color}40);
          }
        `
          )
          .join("")}
        .glowing-chart .recharts-area-curve {
          filter: drop-shadow(2px 4px 6px currentColor);
          stroke-width: 3;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .glowing-chart .recharts-line {
          opacity: 0.95;
        }
        .glowing-chart .recharts-area {
          opacity: 0.95;
        }
        .glowing-chart .recharts-bar {
          opacity: 0.95;
        }
        .glowing-chart {
          background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
          border-radius: 16px;
          padding: 8px;
        }
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0.3; }
        }
        .live-indicator {
          animation: blink 1.5s infinite;
        }
      `}</style>

      <div className="max-w-7xl mb-2  mx-auto">
        {/* Chart */}
        <div className="bg-white/80 rounded-2xl p-6 shadow-lg border border-white/20">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-blue-100">
              <BarChart3 className="h-6 w-6 text-blue-600" />
            </div>
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-bold text-slate-800">
                Open price & Close price analysis
              </h3>
              {isLive && (
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full live-indicator"></div>
                  <span className="text-sm text-green-600 font-medium">
                    LIVE
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Filters Card */}
          <div className="bg-white/80  rounded-2xl p-6 mb-6 shadow-xl border border-white/20 flex flex-wrap gap-4 items-end">
            {/* Symbol Dropdown */}
            <div className="relative w-48" ref={symbolDropdownRef}>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Symbol
              </label>
              <button
                onClick={() => setSymbolDropdownOpen(!symbolDropdownOpen)}
                className="w-full px-4 py-2 border-2 border-blue-500 rounded-lg bg-white shadow-md flex justify-between items-center"
              >
                {selectedSymbols.includes("ALL")
                  ? "All Symbols"
                  : selectedSymbols.join(", ")}
                <svg
                  className="w-4 h-4 text-gray-400"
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

              {symbolDropdownOpen && (
                <div className="absolute mt-1 w-full bg-white border-2 border-blue-500 rounded-lg shadow-lg z-10 max-h-60 overflow-auto">
                  <div
                    onClick={() => handleSymbolChange("ALL")}
                    className={`px-4 py-2 cursor-pointer hover:bg-blue-100 border-b border-gray-200 ${
                      selectedSymbols.includes("ALL")
                        ? "bg-blue-100 font-semibold"
                        : ""
                    }`}
                  >
                    All Symbols
                  </div>
                  {instruments.map((instrument) => (
                    <div
                      key={instrument.key}
                      onClick={() => handleSymbolChange(instrument.key)}
                      className={`px-4 py-2 cursor-pointer hover:bg-blue-100 border-b border-gray-200 last:border-b-0 ${
                        selectedSymbols.includes(instrument.key)
                          ? "bg-blue-100 font-semibold"
                          : ""
                      }`}
                    >
                      {instrument.name}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Time Dropdown */}
            <div className="relative w-40" ref={timeDropdownRef}>
              <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <Calendar className="w-4 h-4 text-gray-600" /> Time
              </label>
              <button
                onClick={() => setTimeDropdownOpen(!timeDropdownOpen)}
                className="w-full px-4 py-2 border-2 border-green-500 rounded-lg bg-white shadow-md flex justify-between items-center"
              >
                {timeFilter}
                <svg
                  className="w-4 h-4 text-gray-400"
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

              {timeDropdownOpen && (
                <div className="absolute mt-1 w-full bg-white border-2 border-green-500 rounded-lg shadow-lg z-10 max-h-48 overflow-auto">
                  {[
                    "Last 7 Days",
                    "Last 14 Days",
                    "Last 30 Days",
                    "Last 60 Days",
                    "Last 90 Days",
                    "CUSTOM",
                  ].map((option) => (
                    <div
                      key={option}
                      onClick={() => {
                        setTimeFilter(option);
                        setTimeDropdownOpen(false);
                      }}
                      className={`px-4 py-2 cursor-pointer hover:bg-green-100 border-b border-gray-200 last:border-b-0 ${
                        timeFilter === option
                          ? "bg-green-100 font-semibold"
                          : ""
                      }`}
                    >
                      {option === "CUSTOM" ? "Custom Range" : option}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Chart Type Dropdown */}
            <div className="relative w-40" ref={chartTypeDropdownRef}>
              <label className="text-sm font-medium text-gray-700 mb-1">
                Chart Type
              </label>
              <button
                onClick={() => setChartTypeDropdownOpen(!chartTypeDropdownOpen)}
                className="w-full px-4 py-2 border-2 border-orange-500 rounded-lg bg-white lg:shadow-orange-500 flex justify-between items-center"
              >
                {chartType === "line"
                  ? "Line"
                  : chartType === "area"
                    ? "Area"
                    : "Bar"}
                <svg
                  className="w-4 h-4 text-gray-400"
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

              {chartTypeDropdownOpen && (
                <div className="absolute mt-1 w-full bg-white border-2 border-orange-500 rounded-lg z-10 max-h-48 overflow-auto">
                  {["line", "area", "bar"].map((type) => (
                    <div
                      key={type}
                      onClick={() => {
                        setChartType(type as "line" | "area" | "bar");
                        setChartTypeDropdownOpen(false);
                      }}
                      className={`px-4 py-2 cursor-pointer hover:bg-orange-100 border-b border-gray-200 last:border-b-0 ${
                        chartType === type ? "bg-orange-100 font-semibold" : ""
                      }`}
                    >
                      {type === "line"
                        ? "Line"
                        : type === "area"
                          ? "Area"
                          : "Bar"}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Custom Date Range */}
            {timeFilter === "CUSTOM" && (
              <div className="flex flex-wrap gap-2 items-center">
                <span className="font-medium text-gray-700">From:</span>
                <input
                  type="date"
                  value={customDateRange.start}
                  onChange={(e) =>
                    setCustomDateRange((prev) => ({
                      ...prev,
                      start: e.target.value,
                    }))
                  }
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  max={new Date().toISOString().split("T")[0]}
                />
                <span className="font-medium text-gray-700">To:</span>
                <input
                  type="date"
                  value={customDateRange.end}
                  onChange={(e) =>
                    setCustomDateRange((prev) => ({
                      ...prev,
                      end: e.target.value,
                    }))
                  }
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  max={new Date().toISOString().split("T")[0]}
                />
              </div>
            )}

            {/* Top Controls: Refresh & Last Updated */}
            <div className="flex right-0 justify-end mb-2">
              <button
                onClick={handleRefresh}
                className="flex items-center gap-2 px-3 py-2 border-2 border-gray-300 rounded-lg bg-white shadow hover:bg-gray-50 transition"
              >
                <RefreshCw className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="justify-end flex mb-2 ">
              <button className="flex items-center gap-2 px-3 py-1 border-2 border-green-400 rounded-lg lg:shadow-green-400 bg-white shadow hover:bg-gray-50 transition">
                Live
              </button>
            </div>
          </div>

          <div className="h-110 mt-5 glowing-chart">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={filteredData}>
                <defs>
                  {getLinesToDisplay().map((line) => (
                    <linearGradient
                      key={line.key}
                      id={`gradient-${line.key}`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor={line.color}
                        stopOpacity={0.8}
                      />
                      <stop
                        offset="95%"
                        stopColor={line.color}
                        stopOpacity={0.1}
                      />
                    </linearGradient>
                  ))}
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
                  domain={[
                    "dataMin - dataMin*0.001",
                    "dataMax + dataMax*0.001",
                  ]}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ paddingTop: "20px" }}
                  iconType="circle"
                />
                {getLinesToDisplay().map((line) => {
                  if (chartType === "area") {
                    return (
                      <Area
                        key={line.key}
                        type="monotone"
                        dataKey={line.key}
                        stroke={line.color}
                        fill={`url(#gradient-${line.key})`}
                        strokeWidth={3}
                      />
                    );
                  } else if (chartType === "bar") {
                    return (
                      <Bar
                        key={line.key}
                        dataKey={line.key}
                        fill={`url(#gradient-${line.key})`}
                        stroke={line.color}
                        strokeWidth={2}
                        radius={[2, 2, 0, 0]}
                      />
                    );
                  } else {
                    return (
                      <Line
                        key={line.key}
                        type="monotone"
                        dataKey={line.key}
                        stroke={line.color}
                        strokeWidth={3}
                        dot={false}
                      />
                    );
                  }
                })}
              </ComposedChart>
            </ResponsiveContainer>
            <div className="justify-end mt-2">
              <span className="text-sm right-0 text-gray-500">
                Last updated:{" "}
                {lastUpdated.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                })}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForexCryptoChart;
