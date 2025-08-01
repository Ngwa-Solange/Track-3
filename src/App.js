import React from "react";
import BloodTypeChart from "./components/BloodTypeChart";
import StockOverTimeChart from "./components/BloodStockChart";
import ExpiryPredictionForm from "./components/ExpiryPredictionForm";

function App() {
  return (
    <div className="App" style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🩸 Blood Bank Dashboard</h1>
      <BloodTypeChart />
      <StockOverTimeChart />
      <ExpiryPredictionForm />
    </div>
  );
}

export default App;
