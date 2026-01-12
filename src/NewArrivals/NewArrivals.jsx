import React from "react";
import "./NewArrivals.css";

const NewArrivals = () => {
  return (
    <div className="new-arrivals" id="running">
      <div className="new-left">
        <p className="small">LATEST DROP</p>
        <h2>NEW ARRIVALS</h2>
        <p className="desc">
          Fresh styles just landed. Be the first to rock the newest additions to
          our collection.
        </p>
        <button className="explore">Explore New →</button>
      </div>

      <div className="new-right">
        <div className="new-card">
          <img src="https://i.imgur.com/DN1YzZa.png" alt="shoe" />
          <h4>Velocity Pro Runner</h4>
          <p>$159.99</p>
        </div>

        <div className="new-card highlight">
          <img src="https://i.imgur.com/wj3Zx7p.png" alt="shoe" />
          <h4>AeroGlide Max</h4>
          <p>$179.99</p>
        </div>
      </div>
    </div>
  );
};

export default NewArrivals;
