import { Link, useNavigate } from "react-router-dom";

function Layout({ children }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2>🏛 Smart City</h2>

        <Link style={styles.link} to="/dashboard">
          Dashboard
        </Link>
        <Link style={styles.link} to="/my-complaints">
          My Complaints
        </Link>
        <Link style={styles.link} to="/map">
          Map
        </Link>

        <button onClick={logout} style={styles.logoutButton}>
          🚪 Logout
        </button>
      </div>

      {/* Main Content */}
      <div style={styles.content}>{children}</div>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "250px",
    backgroundColor: "#0B3D91",
    color: "white",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
    padding: "8px 0",
  },
  logoutButton: {
    backgroundColor: "#d32f2f",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "14px",
    marginTop: "auto",
  },
  content: {
    flex: 1,
    padding: "30px",
    backgroundColor: "#f4f6f9",
  },
};

export default Layout;
