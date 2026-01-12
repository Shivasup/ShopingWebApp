import React from "react";
import { Link } from "react-router-dom";
import "./FeaturedSection.css";

const FeaturedSection = () => {
  return (
    <div className="featured" id="shoes">

      {/* HEADER */}
      <div className="featured-header">
        <div>
          <p className="small">CURATED SELECTION</p>
          <h2>FEATURED</h2>
        </div>

        <Link to="/running" className="view-all">
          View All →
        </Link>
      </div>

      {/* PRODUCTS */}
      <div className="product-grid">

        {/* RUNNING (CLICKABLE) */}
        <div className="product-card">
          <Link to="/running">
            <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" alt="Running Shoe" />
          </Link>
          <p className="cat">RUNNING</p>
          <h4>Velocity Pro Runner</h4>
          <p className="price">$159.99</p>
        </div>

        <div className="product-card">
          <img src="https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500" alt="Lifestyle" />
          <p className="cat">LIFESTYLE</p>
          <h4>Urban Street Elite</h4>
          <p className="price">$129.99</p>
        </div>

        <div className="product-card">
          <img src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500" alt="Training" />
          <p className="cat">TRAINING</p>
          <h4>CrossTrain X</h4>
          <p className="price">$139.99</p>
        </div>

        <div className="product-card">
          <img src="https://images.unsplash.com/photo-1539185441755-769473a23570?w=500" alt="Trail" />
          <p className="cat">TRAIL</p>
          <h4>Trail Blazer GTX</h4>
          <p className="price">$169.99</p>
        </div>

      </div>
    </div>
  );
};

export default FeaturedSection;
