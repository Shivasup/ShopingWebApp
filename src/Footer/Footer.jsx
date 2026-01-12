import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer" id="lifestyle">
      <div className="footer-top">

        <div className="footer-brand">
          <h2>STRIDE</h2>
          <p>
            Premium athletic footwear for those who dare to move. Crafted for
            performance, designed for style.
          </p>
          <div className="social-icons">
  <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
    <i className="fa-brands fa-instagram"></i>
  </a>

  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
    <i className="fa-brands fa-x-twitter"></i>
  </a>

  <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
    <i className="fa-brands fa-facebook-f"></i>
  </a>

  <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
    <i className="fa-brands fa-youtube"></i>
  </a>
</div>

        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <p>All Shoes</p>
          <p>Running</p>
          <p>Lifestyle</p>
          <p>Training</p>
        </div>

        <div className="footer-col">
          <h4>Support</h4>
          <p>Size Guide</p>
          <p>Shipping</p>
          <p>Returns</p>
          <p>Contact Us</p>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <p>About</p>
          <p>Careers</p>
          <p>Sustainability</p>
          <p>Press</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2024 STRIDE. All rights reserved.</p>
        <div>
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
