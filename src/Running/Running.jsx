import React from "react";
import { Link } from "react-router-dom";
import runningShoes from "../data/runningData";
import "./Running.css";

const Running = () => {
  return (
    <div className="running-page">
      {/* Back Button */}
      <Link to="/" className="back-btn">
        ← Back to Home
      </Link>

      <h1>RUNNING SHOES</h1>
      <p>{runningShoes.length} Products</p>

      <div className="running-grid">
        {runningShoes.map((shoe) => (
          <div key={shoe.id} className="running-card">
            <img src={shoe.image} alt={shoe.name} />
            <h4>{shoe.name}</h4>
            <p>₹{shoe.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Running;
