import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer
} from 'recharts';

const StackedBarChart = () => {
  const [data, setData] = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServiceCounts = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_ENDPOINT}/servicecounts`); // update URL as needed
        const rawData = res.data;

        // Step 1: Get list of unique months
        const monthMap = {};
        rawData.forEach(({ month, service, count }) => {
          if (!monthMap[month]) {
            monthMap[month] = {};
          }
          monthMap[month][service] = count;
        });

        // Step 2: Flatten data into [{month, service1: count, service2: count, ...}]
        const chartData = Object.entries(monthMap).map(([month, services]) => ({
          month,
          ...services
        }));

        // Step 3: Extract unique service names (for stacked bars)
        const allServices = Array.from(
          new Set(rawData.map((item) => item.service))
        );

        setData(chartData);
        setServices(allServices);
      } catch (err) {
        console.error('Failed to fetch service counts:', err);
      }
    };

    fetchServiceCounts();
  }, []);

  return (
    <div style={{ width: '100%', height: 350 }}>
      <ResponsiveContainer>
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Legend />
          {services.map((service, index) => (
            <Bar
              key={service}
              dataKey={service}
              stackId="a"
              fill={getColor(index)}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// 🎨 Helper to give different colors to each service
const getColor = (index) => {
  const colors = [
    '#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#8dd1e1', '#d0ed57', '#a4de6c'
  ];
  return colors[index % colors.length];
};

export default StackedBarChart;
