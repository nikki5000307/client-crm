import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { quarter: "Q1", open: 3500, close: 1500 },
  { quarter: "Q2", open: 3800, close: 1400 },
  { quarter: "Q3", open: 4200, close: 1600 },
  { quarter: "Q4", open: 4000, close: 1550 },
];

const LineProgressBars: React.FC = () => {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-md">
      <h3 className="text-lg font-semibold text-violet-700">
        Open Price vs Close Price
      </h3>
      <p className="mb-4 text-sm text-zinc-500">
        Open vs Close with Profit Trend
      </p>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 0 }}
        >
          {/* Axes */}
          <XAxis
            dataKey="quarter"
            stroke="#6b7280"
            interval={0}
            padding={{ left: 20, right: 20 }}
          />
          <YAxis stroke="#6b7280" padding={{ top: 10, bottom: 10 }} />
          <Tooltip />
          <Legend />

          {/* Loss Line */}
          <Line
            type="monotone"
            dataKey="close"
            name="Close trade"
            stroke="#e01616"
            strokeWidth={2}
            dot={{ r: 4, fill: "#e01616" }}
          />

          {/* Loss Line */}
          <Line
            type="monotone"
            dataKey="open"
            name="Open Trade"
            stroke="#99c24d"
            strokeWidth={2}
            dot={{ r: 2, fill: "#99c24d" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineProgressBars;
