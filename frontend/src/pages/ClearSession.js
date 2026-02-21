import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ClearSession() {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear all localStorage
    localStorage.clear();
    
    // Clear all sessionStorage
    sessionStorage.clear();
    
    // Show success message
    setTimeout(() => {
      alert("✅ Session cleared! All old login data removed. You can now register fresh.");
      navigate("/");
    }, 500);
  }, [navigate]);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>🔄 Clearing Session...</h2>
        <p>Removing all old login data...</p>
        <div style={styles.spinner}></div>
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
    textAlign: "center",
    boxShadow: "0 5px 20px rgba(0,0,0,0.3)",
    minWidth: "300px",
  },
  spinner: {
    border: "4px solid #f3f3f3",
    borderTop: "4px solid #0B3D91",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    animation: "spin 1s linear infinite",
    margin: "20px auto",
  },
};

export default ClearSession;
