"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", value: 12 },
  { month: "Feb", value: 24 },
  { month: "Mar", value: 18 },
  { month: "Apr", value: 32 },
  { month: "May", value: 26 },
  { month: "Jun", value: 42 },
];

export default function IncomeChart() {
  return (
    <div className="bg-[#101624] p-8 rounded-3xl mt-8">

      <div className="h-[300px]">

        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <XAxis dataKey="month" stroke="#666" />
            <Tooltip />

            <Area
              dataKey="value"
              stroke="#6d5dfc"
              fill="#6d5dfc"
              fillOpacity={0.2}
            />

          </AreaChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
}