import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      setError("");

      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      if (res.data.role === "admin") {
        setError("Please use Admin Login ❌");
        return;
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      navigate("/dashboard");
    } catch (err) {
      setError("Invalid Email or Password ❌");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>
          <i className="fas fa-city"></i> Smart City - User Login
        </h2>

        {error && <p style={styles.error}>{error}</p>}

        <div style={styles.inputGroup}>
          <i className="fas fa-envelope"></i>
          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div style={styles.inputGroup}>
          <i className="fas fa-lock"></i>
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button onClick={login} style={styles.button}>
          Login
        </button>

        <p>
          Don't have an account? <Link to="/register">Register Here</Link>
        </p>
        <p>
          <Link to="/forgot-password" style={styles.forgotLink}>
            Forgot Password?
          </Link>
        </p>
        <p style={styles.adminLink}>
          <Link to="/login-selection">← Back to Login Selection</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #0B3D91, #1E90FF)",
  },
  card: {
    backgroundColor: "white",
    padding: "40px",
    borderRadius: "10px",
    width: "350px",
    textAlign: "center",
    boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
  },
  inputGroup: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #ccc",
    marginBottom: "15px",
    padding: "8px",
    borderRadius: "5px",
  },
  button: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#0B3D91",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  error: {
    color: "red",
    marginBottom: "10px",
  },
  forgotLink: {
    color: "#0B3D91",
    textDecoration: "none",
  },
  adminLink: {
    marginTop: "10px",
    fontSize: "13px",
    color: "#666",
  },
};

export default Login;
