import React from "react";
import "./Categories.css";

const Categories = () => {
  return (
    <div className="categories">
      <div className="cat-card running">
        <span>RUNNING</span>
      </div>

      <div className="cat-card lifestyle">
        <span>LIFESTYLE</span>
      </div>

      <div className="cat-card training">
        <span>TRAINING</span>
      </div>

      <div className="cat-card basketball">
        <span>BASKETBALL</span>
      </div>
    </div>
  );
};

export default Categories;
