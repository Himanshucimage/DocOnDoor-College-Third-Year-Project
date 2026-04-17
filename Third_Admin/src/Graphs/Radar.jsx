import React, { useEffect, useState } from "react";
import { Treemap, ResponsiveContainer, Tooltip } from "recharts";
import axios from "axios";

const TreemapChartComponent = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchTreemapData = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_ENDPOINT}/servicetreemap`);
        setData(res.data);
      } catch (error) {
        console.error("Error fetching treemap data:", error);
      }
    };

    fetchTreemapData();
  }, []);

  return (
    <div style={{ width: "50%", height: "100%" }}>
      <ResponsiveContainer>
        <Treemap
          data={data}
          dataKey="size"
          nameKey="name"
          stroke="#fff"
          fill="#60a5fa"
          aspectRatio={1.5}
        >
          <Tooltip />
        </Treemap>
      </ResponsiveContainer>
    </div>
  );
};

export default TreemapChartComponent;
