import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const register = async () => {
    try {
      setError("");
      
      if (!name || !email || !password) {
        setError("Please fill all fields ❌");
        return;
      }

      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
      });

      alert("Registration Successful ✅");
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Error registering user ❌");
      console.log(err);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <i className="fas fa-user-plus" style={styles.icon}></i>
          <h2 style={styles.title}>Create Account</h2>
          <p style={styles.subtitle}>Join Smart City Portal</p>
        </div>

        {error && <p style={styles.error}>{error}</p>}

        <div style={styles.inputGroup}>
          <i className="fas fa-user" style={styles.inputIcon}></i>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.inputGroup}>
          <i className="fas fa-envelope" style={styles.inputIcon}></i>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.inputGroup}>
          <i className="fas fa-lock" style={styles.inputIcon}></i>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />
        </div>

        <button onClick={register} style={styles.button}>
          <i className="fas fa-user-plus" style={{ marginRight: "8px" }}></i>
          Register
        </button>

        <div style={styles.footer}>
          <p style={styles.footerText}>
            Already have an account?{" "}
            <a href="/" style={styles.link}>Login here</a>
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "20px",
  },
  card: {
    backgroundColor: "white",
    padding: "50px 40px",
    borderRadius: "20px",
    width: "100%",
    maxWidth: "480px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
  },
  header: {
    textAlign: "center",
    marginBottom: "35px",
  },
  icon: {
    fontSize: "48px",
    color: "#667eea",
    marginBottom: "15px",
  },
  title: {
    margin: "0 0 8px 0",
    fontSize: "32px",
    color: "#2d3748",
    fontWeight: "700",
  },
  subtitle: {
    margin: 0,
    fontSize: "16px",
    color: "#718096",
  },
  error: {
    color: "#e53e3e",
    backgroundColor: "#fff5f5",
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "20px",
    fontSize: "14px",
    border: "1px solid #feb2b2",
  },
  inputGroup: {
    position: "relative",
    marginBottom: "20px",
  },
  inputIcon: {
    position: "absolute",
    left: "15px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#a0aec0",
    fontSize: "18px",
  },
  input: {
    width: "100%",
    padding: "15px 15px 15px 45px",
    fontSize: "16px",
    border: "2px solid #e2e8f0",
    borderRadius: "10px",
    outline: "none",
    transition: "all 0.3s",
    boxSizing: "border-box",
  },
  button: {
    width: "100%",
    padding: "16px",
    backgroundColor: "#667eea",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "18px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s",
    marginTop: "10px",
  },
  footer: {
    marginTop: "25px",
    textAlign: "center",
  },
  footerText: {
    fontSize: "14px",
    color: "#718096",
    margin: 0,
  },
  link: {
    color: "#667eea",
    textDecoration: "none",
    fontWeight: "600",
  },
};

export default Register;
