import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

function MyComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyComplaints();
  }, []);

  const fetchMyComplaints = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/complaints/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setComplaints(res.data);
    } catch (err) {
      console.error("Error fetching complaints:", err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "#FFA500";
      case "In Progress":
        return "#1E90FF";
      case "Resolved":
        return "#4CAF50";
      default:
        return "#999";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Pending":
        return "⏳";
      case "In Progress":
        return "🔄";
      case "Resolved":
        return "✅";
      default:
        return "📋";
    }
  };

  return (
    <Layout>
      <div style={styles.container}>
        <h2 style={styles.title}>📋 My Complaints</h2>

        {loading ? (
          <p style={styles.loading}>Loading...</p>
        ) : complaints.length === 0 ? (
          <div style={styles.empty}>
            <p>No complaints submitted yet</p>
            <p style={styles.emptyHint}>Go to Dashboard to submit a complaint</p>
          </div>
        ) : (
          <div style={styles.complaintList}>
            {complaints.map((complaint) => (
              <div key={complaint._id} style={styles.card}>
                <div style={styles.cardHeader}>
                  <span style={styles.category}>📂 {complaint.category}</span>
                  <span
                    style={{
                      ...styles.statusBadge,
                      backgroundColor: getStatusColor(complaint.status),
                    }}
                  >
                    {getStatusIcon(complaint.status)} {complaint.status}
                  </span>
                </div>

                <p style={styles.text}>{complaint.text}</p>

                <div style={styles.details}>
                  <div style={styles.detailItem}>
                    <strong>🏢 Department:</strong>
                    <span>{complaint.department}</span>
                  </div>
                  <div style={styles.detailItem}>
                    <strong>📅 Submitted:</strong>
                    <span>{new Date(complaint.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div style={styles.detailItem}>
                    <strong>🆔 ID:</strong>
                    <span>{complaint._id.substring(0, 8)}...</span>
                  </div>
                </div>

                <div style={styles.statusTracker}>
                  <div style={styles.statusStep}>
                    <div
                      style={{
                        ...styles.statusDot,
                        backgroundColor: "#4CAF50",
                      }}
                    />
                    <span style={styles.statusLabel}>Submitted</span>
                  </div>
                  <div style={styles.statusLine} />
                  <div style={styles.statusStep}>
                    <div
                      style={{
                        ...styles.statusDot,
                        backgroundColor:
                          complaint.status === "Pending" ? "#ddd" : "#4CAF50",
                      }}
                    />
                    <span style={styles.statusLabel}>In Progress</span>
                  </div>
                  <div style={styles.statusLine} />
                  <div style={styles.statusStep}>
                    <div
                      style={{
                        ...styles.statusDot,
                        backgroundColor:
                          complaint.status === "Resolved" ? "#4CAF50" : "#ddd",
                      }}
                    />
                    <span style={styles.statusLabel}>Resolved</span>
                  </div>
                </div>

                <div style={styles.infoSection}>
                  <p style={styles.infoText}>
                    📌 Status updates are managed by the department team. You'll be notified of any changes.
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

const styles = {
  container: {
    maxWidth: "1000px",
    margin: "0 auto",
  },
  title: {
    color: "#0B3D91",
    marginBottom: "30px",
  },
  loading: {
    textAlign: "center",
    color: "#666",
    padding: "40px",
  },
  empty: {
    textAlign: "center",
    padding: "60px 20px",
    backgroundColor: "#f8f9fa",
    borderRadius: "10px",
    color: "#666",
  },
  emptyHint: {
    fontSize: "14px",
    color: "#999",
    marginTop: "10px",
  },
  complaintList: {
    display: "grid",
    gap: "20px",
  },
  card: {
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    border: "1px solid #e0e0e0",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px",
  },
  category: {
    fontSize: "14px",
    color: "#0B3D91",
    fontWeight: "500",
  },
  statusBadge: {
    padding: "6px 14px",
    borderRadius: "20px",
    color: "white",
    fontSize: "13px",
    fontWeight: "500",
  },
  text: {
    fontSize: "16px",
    lineHeight: "1.6",
    color: "#333",
    marginBottom: "20px",
  },
  details: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px",
    marginBottom: "25px",
    padding: "15px",
    backgroundColor: "#f8f9fa",
    borderRadius: "8px",
  },
  detailItem: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    fontSize: "13px",
  },
  statusTracker: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "20px 10px",
    backgroundColor: "#f8f9fa",
    borderRadius: "8px",
  },
  statusStep: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "8px",
  },
  statusDot: {
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    border: "2px solid white",
    boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
  },
  statusLabel: {
    fontSize: "12px",
    color: "#666",
    fontWeight: "500",
  },
  statusLine: {
    flex: 1,
    height: "2px",
    backgroundColor: "#ddd",
    margin: "0 10px",
  },
  infoSection: {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#f0f8ff",
    borderRadius: "8px",
    border: "1px solid #1E90FF",
  },
  infoText: {
    fontSize: "13px",
    color: "#0B3D91",
    margin: 0,
    textAlign: "center",
  },
};

export default MyComplaints;
