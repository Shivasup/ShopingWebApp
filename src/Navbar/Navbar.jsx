import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">

      <Link to="/" className="logo">STRIDE</Link>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#shoes">Shop</a></li>
        <li><a href="#running">Running</a></li>
        <li><a href="#lifestyle">Lifestyle</a></li>
      </ul>

      <div className="icons">
        <i className="fa fa-search"></i>
        <Link to="/login"><i className="fa fa-user"></i></Link>
        <i className="fa fa-shopping-bag"></i>
      </div>

    </nav>
  );
};

export default Navbar;
