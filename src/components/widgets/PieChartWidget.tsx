"use client";
import { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Sector,
} from "recharts";

const COLORS = [
  "url(#grad1)",
  "url(#grad2)",
  "url(#grad3)",
  "url(#grad4)",
  "url(#grad5)",
  "url(#grad6)",
];

const sampleData = [
  { name: "BASIC", value: 400 },
  { name: "GOLD", value: 300 },
  { name: "PREMIUM", value: 300 },
  { name: "ELITE", value: 200 },
  { name: "ECN ACCOUNT", value: 200 },
];

export default function PieChartWidget({
  title = "Account Distribution",
}: {
  title?: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const renderActiveShape = (props: any) => {
    const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } =
      props;
    return (
      <g>
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius + 12}
          startAngle={startAngle}
          endAngle={endAngle}
          fill={fill}
          style={{
            filter: "drop-shadow(0px 4px 6px rgba(0,0,0,0.2))",
            transition: "all 300ms ease-in-out",
          }}
        />
      </g>
    );
  };

  return (
    <div className="rounded-xl  bg-white text-black shadow-md hover:shadow-lg transition-shadow duration-500">
      {/* Title */}
      <h3 className="text-lg font-semibold text-black p-4 ">{title}</h3>

      {/* Chart */}
      <div className="h-80 flex items-center justify-center p-3">
        <ResponsiveContainer width="80%" height="100%">
          <PieChart onMouseLeave={() => setActiveIndex(null)}>
            {/* Gradients */}
            <defs>
              <linearGradient id="grad1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#818cf8" />
              </linearGradient>
              <linearGradient id="grad2" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f43f5e" />
                <stop offset="100%" stopColor="#fb7185" />
              </linearGradient>
              <linearGradient id="grad3" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#34d399" />
              </linearGradient>
              <linearGradient id="grad4" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#fbbf24" />
              </linearGradient>
              <linearGradient id="grad5" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#60a5fa" />
              </linearGradient>
              <linearGradient id="grad6" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>
            </defs>

            {/* Pie */}
            <Pie
              data={sampleData}
              dataKey="value"
              nameKey="name"
              outerRadius={110}
              innerRadius={50}
              paddingAngle={5}
              isAnimationActive={true}
              animationDuration={1200}
              animationEasing="ease-in-out"
              activeShape={activeIndex !== null ? renderActiveShape : undefined}
              onMouseEnter={(_, idx) => setActiveIndex(idx)}
            >
              {sampleData.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                  style={{
                    transition: "all 300ms ease-in-out ",
                    cursor: "pointer",
                  }}
                />
              ))}
            </Pie>

            {/* Tooltip */}
            <Tooltip
              contentStyle={{
                background: "white transparent",
                color: "black",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                transition: "all 200ms ease-in-out",
              }}
              wrapperStyle={{ outline: "none" }}
            />

            {/* Legend */}
            <Legend
              verticalAlign="bottom"
              align="center"
              iconType="circle"
              wrapperStyle={{
                paddingTop: "10px",
                fontSize: "0.85rem",
                fontWeight: 500,
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
