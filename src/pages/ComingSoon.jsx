import React from "react";
import { Link } from "react-router-dom";
import comingSoonShoes from "../data/comingSoonData";
import "./ComingSoon.css";

const ComingSoon = () => {
  return (
    <div className="coming-container">
      <h1>🚀 New Season Shoes Coming Soon</h1>
      <p>Exclusive next-gen running shoes launching soon.</p>

      <div className="coming-grid">
        {comingSoonShoes.map((shoe) => (
          <div key={shoe.id} className="coming-card">
            <img src={shoe.img} alt={shoe.name} />
            <h4>{shoe.name}</h4>
            <p>{shoe.price}</p>
            <span className="badge">Coming Soon</span>
          </div>
        ))}
      </div>

      <Link to="/" className="back-home">← Back to Home</Link>
    </div>
  );
};

export default ComingSoon;
