import React, { useEffect, useState } from "react";
import axios from "axios";
import Plot from "react-plotly.js";

const BloodTypeChart = () => {
  const [labels, setLabels] = useState([]);
  const [values, setValues] = useState([]);

  useEffect(() => {
    axios
      .get("https://blood-bank-backend-fixed.onrender.com/chart/blood-types")
      .then((res) => {
        const data = res.data;

        console.log("API response:", data);

        const sortedData = data.sort((a, b) => a.label.localeCompare(b.label));

        const labelsArray = sortedData.map((item) => item.label);
        const valuesArray = sortedData.map((item) => Number(item.value));

        console.log("Labels:", labelsArray);
        console.log("Values:", valuesArray);

        setLabels(labelsArray);
        setValues(valuesArray);
      })
      .catch((error) => {
        console.error("Error fetching chart data:", error);
      });
  }, []);

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "1rem" }}>
      <h3 style={{ textAlign: "center" }}>Blood Type Distribution</h3>
      <Plot
        data={[
          {
            type: "bar",
            x: labels,
            y: values,
            marker: { color: "#1f77b4" },
            text: values.map((v) => v.toLocaleString()),
            textposition: "auto",
          },
        ]}
        layout={{
          title: { text: "Blood Type Distribution", font: { size: 20 } },
          xaxis: {
            title: "Blood Type",
            tickangle: -30,
          },
          yaxis: {
            title: "Units Available",
            tickformat: ",d", // thousands formatting
            range: [Math.min(...values) - 100, Math.max(...values) + 100],
          },
          margin: { t: 60, l: 60, r: 30, b: 80 },
          height: 450,
          bargap: 0.2,
        }}
        config={{ responsive: true }}
        style={{ width: "100%", height: "100%" }}
        useResizeHandler
      />
    </div>
  );
};

export default BloodTypeChart;
