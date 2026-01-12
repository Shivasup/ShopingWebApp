import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <div className="hero" id="home">
      {" "}
      {/* 👈 add this */}
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <p className="collection">NEW COLLECTION 2024</p>

        <h1>
          RUN YOUR <br />
          OWN RACE
        </h1>

        <p className="hero-text">
          Discover footwear engineered for champions. Where cutting-edge
          technology meets uncompromising style.
        </p>

        <div className="hero-buttons">
          <button className="btn primary">Shop Now →</button>
          <button className="btn secondary">New Arrivals</button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
