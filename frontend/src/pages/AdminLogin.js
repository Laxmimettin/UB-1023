import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      setError("");

      if (!email || !password) {
        setError("Please enter email and password ❌");
        return;
      }

      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      if (res.data.role !== "admin") {
        setError("Access Denied: Admin credentials required ❌");
        return;
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      navigate("/admin");
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Invalid Admin Credentials ❌");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>
          <i className="fas fa-user-shield"></i> Admin Login
        </h2>

        {error && <p style={styles.error}>{error}</p>}

        <div style={styles.inputGroup}>
          <i className="fas fa-envelope"></i>
          <input
            type="email"
            placeholder="Admin Email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div style={styles.inputGroup}>
          <i className="fas fa-lock"></i>
          <input
            type="password"
            placeholder="Admin Password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button onClick={login} style={styles.button}>
          Login as Admin
        </button>

        <p style={styles.userLink}>
          <a href="/login-selection">← Back to Login Selection</a>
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
    background: "linear-gradient(to right, #1a237e, #0B3D91)",
  },
  card: {
    backgroundColor: "white",
    padding: "40px",
    borderRadius: "10px",
    width: "350px",
    textAlign: "center",
    boxShadow: "0 5px 20px rgba(0,0,0,0.3)",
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
    backgroundColor: "#1a237e",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  error: {
    color: "red",
    marginBottom: "10px",
  },
  userLink: {
    marginTop: "15px",
    fontSize: "14px",
  },
};

export default AdminLogin;
