import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";

function ForgotPassword() {
  const [step, setStep] = useState(1); // 1: email, 2: reset
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const verifyEmail = async () => {
    if (!email) {
      setError("Please enter your email");
      return;
    }
    try {
      setLoading(true);
      setError("");
      await axios.post("http://localhost:5000/api/auth/verify-email", { email });
      setSuccess("Email verified ✅");
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || "Email not found");
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async () => {
    if (!newPassword || !confirmPassword) {
      setError("Please fill all fields");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    try {
      setLoading(true);
      setError("");
      await axios.post("http://localhost:5000/api/auth/reset-password", {
        email,
        newPassword,
      });
      setSuccess("Password reset successfully! ✅");
      setTimeout(() => {
        window.location.href = "/";
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Error resetting password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>
          <i className="fas fa-key"></i> Reset Password
        </h2>

        {error && <p style={styles.error}>{error}</p>}
        {success && <p style={styles.success}>{success}</p>}

        {step === 1 && (
          <div>
            <p style={styles.stepInfo}>
              Enter your email to reset your password
            </p>
            <div style={styles.inputGroup}>
              <i className="fas fa-envelope"></i>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button
              onClick={verifyEmail}
              style={styles.button}
              disabled={loading}
            >
              {loading ? "Verifying..." : "Verify Email"}
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <p style={styles.stepInfo}>Enter your new password</p>
            <div style={styles.inputGroup}>
              <i className="fas fa-lock"></i>
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <div style={styles.inputGroup}>
              <i className="fas fa-lock"></i>
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
            <button
              onClick={resetPassword}
              style={styles.button}
              disabled={loading}
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>
            <p style={styles.link} onClick={() => setStep(1)}>
              <i className="fas fa-arrow-left"></i> Change Email
            </p>
          </div>
        )}

        <p>
          Remember your password? <Link to="/">Login Here</Link>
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
    width: "400px",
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
    backgroundColor: "#0B3D91",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    width: "100%",
    marginBottom: "15px",
    fontSize: "16px",
  },
  error: {
    color: "red",
    marginBottom: "15px",
  },
  success: {
    color: "green",
    marginBottom: "15px",
  },
  stepInfo: {
    color: "#666",
    marginBottom: "20px",
  },
  link: {
    color: "#0B3D91",
    cursor: "pointer",
    textDecoration: "underline",
  },
};

export default ForgotPassword;