"use client";

import { BarChart3 } from "lucide-react";

type Metric = {
  label: string;
  value: number;
  textColor: string;
  barColor: string;
};

const metrics: Metric[] = [
  {
    label: "Account A",
    value: 75,
    textColor: "text-emerald-600",
    barColor: "bg-gradient-to-r from-yellow-300 to-emerald-600",
  },
  {
    label: "Account B",
    value: 60,
    textColor: "text-blue-500",
    barColor: "bg-gradient-to-r from-pink-500 to-blue-600",
  },
  {
    label: "Account C",
    value: 90,
    textColor: "text-orange-500",
    barColor: "bg-gradient-to-r from-amber-300 to-orange-600",
  },
  {
    label: "Account D",
    value: 45,
    textColor: "text-rose-500",
    barColor: "bg-gradient-to-r from-pink-300 to-rose-600",
  },
  {
    label: "Account E",
    value: 82,
    textColor: "text-violet-700",
    barColor: "bg-gradient-to-r from-pink-400 to-violet-700",
  },
];

export default function GlobalProgress() {
  return (
    <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-amber-100/70 via-orange-60/40 to-white p-6 border-b border-1 border-amber-300">
      {/* Header */}
      <div className="mb-1 flex items-center gap-2">
        <BarChart3 className="h-5 w-5 text-orange-600" />
        <h3 className="text-lg font-semibold text-orange-600">
          Overall Accounts Balance
        </h3>
      </div>
      <p className="mb-4 text-sm text-zinc-500">Performance metrics overview</p>

      {/* Progress list */}
      <div className="space-y-4">
        {metrics.map((metric) => (
          <div key={metric.label}>
            <div className="mb-4 flex  items-center justify-between">
              <span className="text-sm font-medium text-black">
                {metric.label}
              </span>
              <span className={`text-sm font-semibold ${metric.textColor}`}>
                {metric.value}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200">
              <div
                className={`h-2 rounded-full ${metric.barColor}`}
                style={{ width: `${metric.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
