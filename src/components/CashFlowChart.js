"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { month: "May", income: 40, expense: 35 },
  { month: "Jun", income: 45, expense: 40 },
  { month: "Jul", income: 42, expense: 43 },
  { month: "Aug", income: 60, expense: 55 },
  { month: "Sep", income: 62, expense: 60 },
  { month: "Oct", income: 70, expense: 64 },
];

export default function CashFlowChart() {
  return (
    <div className="bg-[#121826] rounded-3xl p-6">
      <h2 className="font-semibold text-lg mb-6">
        Monthly Cash Flow
      </h2>

      <div className="w-full h-[300px] min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="month" stroke="#999" />
            <Tooltip />
            <Bar dataKey="income" fill="#7267ff" radius={6} />
            <Bar dataKey="expense" fill="#35d399" radius={6} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}