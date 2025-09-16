 "use client";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";

type DataPoint = {
  name: string;
  balance: number;
  deposits: number;
  withdrawals: number;
};

// Demo chart data - keeping the same data structure
const data: DataPoint[] = [
  { name: "Jan", balance: 7000, deposits: 2000, withdrawals: 800 },
  { name: "Feb", balance: 12000, deposits: 3500, withdrawals: 1100 },
  { name: "Mar", balance: 15000, deposits: 3000, withdrawals: 600 },
  { name: "Apr", balance: 18500, deposits: 3200, withdrawals: 900 },
  { name: "May", balance: 22000, deposits: 3100, withdrawals: 700 },
  { name: "Jun", balance: 23500, deposits: 1500, withdrawals: 400 },
];

export default function AccountBalanceChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="rounded-xl border border-zinc-200 bg-white h-80 p-4 text-black shadow-lg"
    >
      <div className="mb-3">
        <h3 className="text-base font-semibold text-emerald-600 tracking-tight">
          Account Balance Trend ●
        </h3>
        <p className="text-xs text-gray-600">
          Monthly balance progression with deposits and withdrawals
        </p>
      </div>
      <ResponsiveContainer width="100%" height="calc(100% - 2rem)">
        <LineChart
          data={data}
          margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
        >
          {/* Removed CartesianGrid, Tooltip, and Legend for a cleaner look */}
          <XAxis dataKey="name" tick={{ fill: "#000" }} />
          <YAxis tick={{ fill: "#000" }} />

          {/* Balance - Solid Green */}
          <Line
            type="monotone"
            dataKey="balance"
            stroke="#16a34a" // Solid green
            strokeWidth={3}
            dot={{ r: 6, fill: "#16a34a", stroke: "#fff", strokeWidth: 2 }}
            activeDot={{ r: 10 }}
            isAnimationActive={true}
            animationDuration={1800}
            animationEasing="ease-in-out"
          />

          {/* Deposits - Blue Dashed */}
          <Line
            type="monotone"
            dataKey="deposits"
            stroke="#3b82f6" // Blue
            strokeDasharray="5 5" // Dashed line
            strokeWidth={2}
            dot={{ r: 5, fill: "#3b82f6", stroke: "#fff", strokeWidth: 1 }}
            isAnimationActive={true}
            animationDuration={2000}
            animationEasing="ease-in"
          />

          {/* Withdrawals - Red Dashed */}
          <Line
            type="monotone"
            dataKey="withdrawals"
            stroke="#ef4444" // Red
            strokeDasharray="5 5" // Dashed line
            strokeWidth={2}
            dot={{ r: 5, fill: "#ef4444", stroke: "#fff", strokeWidth: 1 }}
            isAnimationActive={true}
            animationDuration={2200}
            animationEasing="ease-out"
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}