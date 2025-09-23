"use client";

import * as React from "react";
import { CartesianGrid, Line, LineChart, XAxis } from "recharts";
import { ArrowDownCircle, ArrowUpCircle } from "lucide-react";

export const description = "An interactive line chart";

const chartData = [
  { date: "2024-04-01", deposit: 222, withdrawal: 150 },
  { date: "2024-04-02", deposit: 97, withdrawal: 180 },
  { date: "2024-04-03", deposit: 167, withdrawal: 120 },
  { date: "2024-04-04", deposit: 242, withdrawal: 260 },
  { date: "2024-04-05", deposit: 373, withdrawal: 290 },
  { date: "2024-04-06", deposit: 301, withdrawal: 340 },
  { date: "2024-04-07", deposit: 245, withdrawal: 180 },
  { date: "2024-04-08", deposit: 409, withdrawal: 320 },
  { date: "2024-04-09", deposit: 59, withdrawal: 110 },
  { date: "2024-04-10", deposit: 261, withdrawal: 190 },
  { date: "2024-04-11", deposit: 327, withdrawal: 350 },
  { date: "2024-04-12", deposit: 292, withdrawal: 210 },
  { date: "2024-04-13", deposit: 342, withdrawal: 380 },
  { date: "2024-04-14", deposit: 137, withdrawal: 220 },
  { date: "2024-04-15", deposit: 120, withdrawal: 170 },
  { date: "2024-04-16", deposit: 138, withdrawal: 190 },
  { date: "2024-04-17", deposit: 446, withdrawal: 360 },
  { date: "2024-04-18", deposit: 364, withdrawal: 410 },
  { date: "2024-04-19", deposit: 243, withdrawal: 180 },
  { date: "2024-04-20", deposit: 89, withdrawal: 150 },
  { date: "2024-04-21", deposit: 137, withdrawal: 200 },
  { date: "2024-04-22", deposit: 224, withdrawal: 170 },
  { date: "2024-04-23", deposit: 138, withdrawal: 230 },
  { date: "2024-04-24", deposit: 387, withdrawal: 290 },
  { date: "2024-04-25", deposit: 215, withdrawal: 250 },
  { date: "2024-04-26", deposit: 75, withdrawal: 130 },
  { date: "2024-04-27", deposit: 383, withdrawal: 420 },
  { date: "2024-04-28", deposit: 122, withdrawal: 180 },
  { date: "2024-04-29", deposit: 315, withdrawal: 240 },
  { date: "2024-04-30", deposit: 454, withdrawal: 380 },
  { date: "2024-05-01", deposit: 165, withdrawal: 220 },
  { date: "2024-05-02", deposit: 293, withdrawal: 310 },
  { date: "2024-05-03", deposit: 247, withdrawal: 190 },
  { date: "2024-05-04", deposit: 385, withdrawal: 420 },
  { date: "2024-05-05", deposit: 481, withdrawal: 390 },
  { date: "2024-05-06", deposit: 498, withdrawal: 520 },
  { date: "2024-05-07", deposit: 388, withdrawal: 300 },
  { date: "2024-05-08", deposit: 149, withdrawal: 210 },
  { date: "2024-05-09", deposit: 227, withdrawal: 180 },
  { date: "2024-05-10", deposit: 293, withdrawal: 330 },
  { date: "2024-05-11", deposit: 335, withdrawal: 270 },
  { date: "2024-05-12", deposit: 197, withdrawal: 240 },
  { date: "2024-05-13", deposit: 197, withdrawal: 160 },
  { date: "2024-05-14", deposit: 448, withdrawal: 490 },
  { date: "2024-05-15", deposit: 473, withdrawal: 380 },
  { date: "2024-05-16", deposit: 338, withdrawal: 400 },
  { date: "2024-05-17", deposit: 499, withdrawal: 420 },
  { date: "2024-05-18", deposit: 315, withdrawal: 350 },
  { date: "2024-05-19", deposit: 235, withdrawal: 180 },
  { date: "2024-05-20", deposit: 177, withdrawal: 230 },
  { date: "2024-05-21", deposit: 82, withdrawal: 140 },
  { date: "2024-05-22", deposit: 81, withdrawal: 120 },
  { date: "2024-05-23", deposit: 252, withdrawal: 290 },
  { date: "2024-05-24", deposit: 294, withdrawal: 220 },
  { date: "2024-05-25", deposit: 201, withdrawal: 250 },
  { date: "2024-05-26", deposit: 213, withdrawal: 170 },
  { date: "2024-05-27", deposit: 420, withdrawal: 460 },
  { date: "2024-05-28", deposit: 233, withdrawal: 190 },
  { date: "2024-05-29", deposit: 78, withdrawal: 130 },
  { date: "2024-05-30", deposit: 340, withdrawal: 280 },
  { date: "2024-05-31", deposit: 178, withdrawal: 230 },
  { date: "2024-06-01", deposit: 178, withdrawal: 200 },
  { date: "2024-06-02", deposit: 470, withdrawal: 410 },
  { date: "2024-06-03", deposit: 103, withdrawal: 160 },
  { date: "2024-06-04", deposit: 439, withdrawal: 380 },
  { date: "2024-06-05", deposit: 88, withdrawal: 140 },
  { date: "2024-06-06", deposit: 294, withdrawal: 250 },
  { date: "2024-06-07", deposit: 323, withdrawal: 370 },
  { date: "2024-06-08", deposit: 385, withdrawal: 320 },
  { date: "2024-06-09", deposit: 438, withdrawal: 480 },
  { date: "2024-06-10", deposit: 155, withdrawal: 200 },
  { date: "2024-06-11", deposit: 92, withdrawal: 150 },
  { date: "2024-06-12", deposit: 492, withdrawal: 420 },
  { date: "2024-06-13", deposit: 81, withdrawal: 130 },
  { date: "2024-06-14", deposit: 426, withdrawal: 380 },
  { date: "2024-06-15", deposit: 307, withdrawal: 350 },
  { date: "2024-06-16", deposit: 371, withdrawal: 310 },
  { date: "2024-06-17", deposit: 475, withdrawal: 520 },
  { date: "2024-06-18", deposit: 107, withdrawal: 170 },
  { date: "2024-06-19", deposit: 341, withdrawal: 290 },
  { date: "2024-06-20", deposit: 408, withdrawal: 450 },
  { date: "2024-06-21", deposit: 169, withdrawal: 210 },
  { date: "2024-06-22", deposit: 317, withdrawal: 270 },
  { date: "2024-06-23", deposit: 480, withdrawal: 530 },
  { date: "2024-06-24", deposit: 132, withdrawal: 180 },
  { date: "2024-06-25", deposit: 141, withdrawal: 190 },
  { date: "2024-06-26", deposit: 434, withdrawal: 380 },
  { date: "2024-06-27", deposit: 448, withdrawal: 490 },
  { date: "2024-06-28", deposit: 149, withdrawal: 200 },
  { date: "2024-06-29", deposit: 103, withdrawal: 160 },
  { date: "2024-06-30", deposit: 446, withdrawal: 400 },
];

const chartConfig = {
  views: {
    label: "Transactions",
  },
  deposit: {
    label: "Deposit",
    color: "#3b82f6", // blue-500
    icon: ArrowUpCircle,
  },
  withdrawal: {
    label: "Withdrawal",
    color: "#ef4444", // red-500
    icon: ArrowDownCircle,
  },
};

export default function ChartLineInteractive() {
  const [activeChart, setActiveChart] = React.useState<
    "deposit" | "withdrawal"
  >("deposit");

  const total = React.useMemo(
    () => ({
      deposit: chartData.reduce((acc, curr) => acc + curr.deposit, 0),
      withdrawal: chartData.reduce((acc, curr) => acc + curr.withdrawal, 0),
    }),
    []
  );

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow">
      <header className="flex flex-col sm:flex-row justify-between items-center border-b pb-4 mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">
            Line Chart - Interactive
          </h2>
          <p className="text-sm text-gray-600">
            Showing total transactions for the last 3 months
          </p>
        </div>
        <div className="flex mt-4 sm:mt-0 space-x-4">
          {(["deposit", "withdrawal"] as const).map((key) => {
            const Icon = chartConfig[key].icon;
            const isActive = activeChart === key;
            return (
              <button
                key={key}
                onClick={() => setActiveChart(key)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md font-semibold transition ${
                  isActive
                    ? "bg-gray-200 text-gray-900"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                aria-pressed={isActive}
                type="button"
              >
                <Icon
                  className={`w-5 h-5 ${
                    isActive ? chartConfig[key].color : "text-gray-400"
                  }`}
                  strokeWidth={2}
                />
                <span>{chartConfig[key].label}</span>
                <span className="ml-2 font-bold text-lg">
                  {total[key].toLocaleString()}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      <LineChart
        width={800}
        height={300}
        data={chartData}
        margin={{ top: 10, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={30}
          tickFormatter={(value) => {
            const date = new Date(value);
            return date.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            });
          }}
        />
        <Line
          type="monotone"
          dataKey={activeChart}
          stroke={chartConfig[activeChart].color}
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </div>
  );
}
