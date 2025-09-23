import { useState, useMemo } from "react";
import {
  Line,
  Area,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Calendar } from "lucide-react";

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
  const [timeFilter, setTimeFilter] = useState<string>("1M");
  const [customDateRange, setCustomDateRange] = useState<CustomDateRange>({
    start: "",
    end: "",
  });
  const [chartType, setChartType] = useState<"line" | "area">("line");
  const [selectedSymbols, setSelectedSymbols] = useState<string[]>(["ALL"]);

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

  const filteredData = useMemo(() => {
    const now = new Date();
    let startDate: Date;

    switch (timeFilter) {
      case "TODAY":
        startDate = new Date(now);
        startDate.setHours(0, 0, 0, 0);
        startDate.setDate(startDate.getDate() - 7);
        break;
      case "1W":
        startDate = new Date(now);
        startDate.setDate(startDate.getDate() - 7);
        break;
      case "1M":
        startDate = new Date(now);
        startDate.setDate(startDate.getDate() - 30);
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

  return (
    <div className=" mt-6">
      <div className="max-w-7xl mx-auto">
        {/* Chart */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
          {/* Filters Card */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 mb-6 shadow-xl border border-white/20 flex flex-wrap gap-4 items-end">
            {/* Symbol Dropdown */}
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-1">
                Symbol
              </label>
              <select
                value={
                  selectedSymbols.includes("ALL") ? "ALL" : selectedSymbols[0]
                }
                onChange={(e) => handleSymbolChange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="ALL">All Symbols</option>
                {instruments.map((instrument) => (
                  <option key={instrument.key} value={instrument.key}>
                    {instrument.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Time Dropdown */}
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <Calendar className="w-4 h-4 text-gray-600" /> Time
              </label>
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="TODAY">Today</option>
                <option value="1W">Last Week</option>
                <option value="1M">Last Month</option>
                <option value="CUSTOM">Custom Range</option>
              </select>
            </div>

            {/* Chart Type */}
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-1">
                Chart Type
              </label>
              <select
                value={chartType}
                onChange={(e) =>
                  setChartType(e.target.value as "line" | "area")
                }
                className="px-3 py-2  border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="line">Line</option>
                <option value="area">Area</option>
              </select>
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
          </div>
          <div className="h-96">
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
                {getLinesToDisplay().map((line) =>
                  chartType === "area" ? (
                    <Area
                      key={line.key}
                      type="monotone"
                      dataKey={line.key}
                      stroke={line.color}
                      fill={`url(#gradient-${line.key})`}
                      strokeWidth={2}
                      name={line.name}
                    />
                  ) : (
                    <Line
                      key={line.key}
                      type="monotone"
                      dataKey={line.key}
                      stroke={line.color}
                      strokeWidth={3}
                      dot={false}
                      name={line.name}
                      activeDot={{ r: 6, fill: line.color }}
                    />
                  )
                )}
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForexCryptoChart;
