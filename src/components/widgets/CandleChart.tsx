// src/components/widgets/CandleChart.tsx
import React from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar,
  ErrorBar,
} from "recharts";

// ✅ Sample OHLC data with wick values
const chartData = [
  { date: "Sep 1", open: 100, close: 110, high: 115, low: 95, wick: [95, 115] },
  {
    date: "Sep 2",
    open: 110,
    close: 105,
    high: 118,
    low: 100,
    wick: [100, 118],
  },
  {
    date: "Sep 3",
    open: 105,
    close: 120,
    high: 125,
    low: 102,
    wick: [102, 125],
  },
  {
    date: "Sep 4",
    open: 120,
    close: 115,
    high: 128,
    low: 110,
    wick: [110, 128],
  },
  {
    date: "Sep 5",
    open: 115,
    close: 130,
    high: 135,
    low: 112,
    wick: [112, 135],
  },
];

// ✅ Props typing for the custom candle body
interface CandleShapeProps {
  x: number;
  y: number;
  width: number;
  height: number;
  payload: {
    open: number;
    close: number;
  };
}

// ✅ Custom candle body (open–close rectangle)
const CandleShape: React.FC<CandleShapeProps> = ({
  x,
  y,
  width,
  height,
  payload,
}) => {
  const isBullish = payload.close > payload.open;
  const fillColor = isBullish ? "#218524" : "#ed1c7a";

  return (
    <rect
      x={x + width * 0.25}
      y={isBullish ? y : y + height}
      width={width * 0.5}
      height={Math.abs(height) || 1} // never negative, minimum 1px
      fill={fillColor}
    />
  );
};

export default function CandleChart() {
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 w-full max-w-5xl mx-auto">
      <h2 className="text-lg font-semibold mb-4">Candlestick Chart</h2>

      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={chartData}
            margin={{ top: 20, right: 20, bottom: 20, left: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tickLine={false} axisLine={false} />
            <YAxis />
            <Tooltip />
            <Legend />

            {/* ✅ Candles */}
            <Bar
              dataKey="close"
              fill="#8884d8"
              barSize={20}
              isAnimationActive={false}
              shape={(props: any) => <CandleShape {...props} />}
            >
              {/* ✅ Wicks */}
              <ErrorBar dataKey="wick" direction="y" stroke="#000" width={2} />
            </Bar>
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
