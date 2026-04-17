import React from "react";
import {
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const ComposedChartComponent = ({ daydata }) => {
  return (
    <div style={{ width: "80%", height: "120%" }}>
      <ResponsiveContainer>
        <ComposedChart data={daydata} margin={{ top: 20, right: 30, bottom: 5 }}>
          <CartesianGrid stroke="#f5f5f5" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="value" barSize={20} fill="#3b82f6" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ComposedChartComponent;
