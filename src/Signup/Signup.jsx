import { Link } from "react-router-dom";
import "./Signup.css";

const Signup = () => {
  return (
    <div className="auth-wrapper">
      <div className="auth-box">

        <Link to="/" className="back">← Back to Home</Link>

        <h1>CREATE ACCOUNT</h1>
        <p>Join the STRIDE family</p>

        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Password" />
        <input type="password" placeholder="Conform3 Password" />

        <button>Create Account</button>

        <p>
          Already have an account? <Link to="/login">Sign in</Link>
        </p>

      </div>
    </div>
  );
};

export default Signup;
