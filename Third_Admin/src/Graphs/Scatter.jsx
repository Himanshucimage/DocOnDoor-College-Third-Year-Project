import React from "react";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { age: 25, visits: 2 },
  { age: 30, visits: 3 },
  { age: 45, visits: 5 },
  { age: 50, visits: 7 },
  { age: 60, visits: 8 },
  { age: 70, visits: 6 },
];

const ScatterChartComponent = () => {
  return (
    <div style={{ width: "80%", height: "100%" }}>
      <ResponsiveContainer>
        <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid />
          <XAxis type="number" dataKey="age" name="Age" />
          <YAxis type="number" dataKey="visits" name="Visits" />
          <Tooltip cursor={{ strokeDasharray: "3 3" }} />
          <Scatter name="Patients" data={data} fill="#3b82f6" />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ScatterChartComponent;
