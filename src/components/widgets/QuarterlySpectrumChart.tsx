"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { quarter: "Q1", open: 4200, close: 3500, profit: 1500 },
  { quarter: "Q2", open: 4600, close: 3800, profit: 1400 },
  { quarter: "Q3", open: 5000, close: 4200, profit: 1600 },
  { quarter: "Q4", open: 4800, close: 4000, profit: 1550 },
];

export default function QuarterlySpectrumChart() {
  return (
    <div className="relative overflow-hidden rounded-xl border-b-violet-400 bg-gradient-to-br from-violet-200 to-white p-4">
      <div className="mb-1 flex items-center gap-2">
        <h3 className="text-lg font-semibold text-violet-700">
          Open Price vs Close Price
        </h3>
        <p className="text-sm text-zinc-500 mb-4">
          Open Trade vs close Trade analysis
        </p>
      </div>
      <div className="space-y-4">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart
            data={data}
            margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorOpen" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.6} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorClose" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.6} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="quarter" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip />
            <Legend />

            {/* ✅ Open Price */}
            <Area
              type="monotone"
              dataKey="open"
              name="Open trade"
              stroke="#8b5cf6"
              fillOpacity={1}
              fill="url(#colorOpen)"
            />

            {/* ✅ Close Price */}
            <Area
              type="monotone"
              dataKey="close"
              name="Close trade"
              stroke="#f59e0b"
              fillOpacity={1}
              fill="url(#colorClose)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
