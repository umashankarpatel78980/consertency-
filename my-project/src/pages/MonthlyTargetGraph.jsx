import React, { useMemo } from "react";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const MonthlyTargetGraph = ({ activeDays }) => {
  // Example monthly target
  const monthlyTarget = 300; // You can replace by API or props

  const totalDays = activeDays?.length || 1;

  // Daily required target
  const dailyTarget = totalDays > 0 ? Math.ceil(monthlyTarget / totalDays) : 0;

  // Convert your activeDays to graph format
  const graphData = useMemo(() => {
    if (!activeDays || activeDays.length === 0) return [];
    return activeDays.map((day) => {
      return {
        day: day.date,
        actual: day.totalCalls || 0,
        required: dailyTarget,
      };
    });
  }, [activeDays, dailyTarget]);

  return (
    <div className="w-full bg-white p-5 rounded-xl shadow-md mt-5">
      <h2 className="text-xl font-bold mb-3 text-gray-800">
        📊 Monthly Target Analysis
      </h2>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={graphData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" tick={{ fontSize: 10 }} />
          <YAxis />
          <Tooltip />
          <Legend />

          <Bar
            dataKey="actual"
            name="Actual Calls"
            fill="#2563eb" // pura blue color
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MonthlyTargetGraph;
