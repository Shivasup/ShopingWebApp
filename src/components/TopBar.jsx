import React from "react";
import { Link } from "react-router-dom";
import "./TopBar.css";

const TopBar = () => {
  return (
    <Link to="/coming-soon" className="topbar">
      <marquee>
        🔥 New Season Shoes Coming Soon — Click Here to Explore
      </marquee>
    </Link>
  );
};

export default TopBar;
