import React from "react";
import "./Join.css";

const Join = () => {
  return (
    <div className="join" id="running">
      <h2>JOIN THE MOVEMENT</h2>
      <p>
        Subscribe for exclusive drops, early access, and 15% off your first
        order.
      </p>

      <div className="join-form">
        <input type="email" placeholder="Enter your email" />
        <button>Subscribe</button>
      </div>
    </div>
  );
};

export default Join;
