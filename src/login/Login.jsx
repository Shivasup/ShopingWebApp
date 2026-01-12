import { Link } from "react-router-dom";
import "./Login.css";

const Login = () => {
  return (
    <div className="auth-wrapper">
      <div className="auth-box">

        <Link to="/" className="back">← Back to Home</Link>

        <h1>SIGN IN</h1>
        <p>Welcome back to STRIDE</p>

        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Password" />

        <div className="row">
          <label>
            <input type="checkbox" /> Remember me
          </label>
          <span className="forgot">Forgot password?</span>
        </div>

        <button>Sign In</button>

        <p>
          Don’t have an account? <Link to="/signup">Create one</Link>
        </p>

      </div>
    </div>
  );
};

export default Login;
