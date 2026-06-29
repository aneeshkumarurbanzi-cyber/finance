"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Salary", value: 43 },
  { name: "Office", value: 28 },
  { name: "Outsourcing", value: 13 },
  { name: "Other", value: 16 },
];

const COLORS = [
  "#7267ff",
  "#35d399",
  "#ff5c5c",
  "#4b5563",
];

export default function ExpenseChart() {
  return (
    <div className="bg-[#121826] rounded-3xl p-6">
      <h2 className="text-lg font-semibold mb-6">
        Expense Breakdown
      </h2>

      <div className="w-full h-[300px] min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius={70}
              outerRadius={100}
              paddingAngle={3}
            >
              {data.map((item, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}