import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import "@fortawesome/fontawesome-free/css/all.min.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

function Admin() {
  const [complaints, setComplaints] = useState([]);
  const [filteredComplaints, setFilteredComplaints] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterDept, setFilterDept] = useState("All");
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") {
      navigate("/dashboard");
    }
    fetchComplaints();
    
    const interval = setInterval(() => {
      fetchComplaints();
    }, 3000);
    
    return () => clearInterval(interval);
  }, [navigate]);

  useEffect(() => {
    applyFilters();
  }, [complaints, filterStatus, filterDept]);

  const fetchComplaints = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/complaints");
      setComplaints(res.data);

      const pending = res.data.filter((c) => c.status === "Pending").length;
      const inProgress = res.data.filter((c) => c.status === "In Progress").length;
      const resolved = res.data.filter((c) => c.status === "Resolved").length;

      setStats({
        total: res.data.length,
        pending,
        inProgress,
        resolved,
      });
    } catch (err) {
      console.error("Error fetching complaints:", err);
    }
  };

  const applyFilters = () => {
    let filtered = complaints;

    if (filterStatus !== "All") {
      filtered = filtered.filter((c) => c.status === filterStatus);
    }

    if (filterDept !== "All") {
      filtered = filtered.filter((c) => c.department === filterDept);
    }

    setFilteredComplaints(filtered);
  };

  const updateComplaintStatus = async (id, newStatus) => {
    try {
      const complaint = complaints.find(c => c._id === id);
      if (complaint?.isLocked) {
        alert("❌ Cannot modify - Complaint is already resolved and locked");
        return;
      }
      
      await axios.put(`http://localhost:5000/api/complaints/${id}`, {
        status: newStatus,
      });
      await fetchComplaints();
      setSelectedComplaint(null);
    } catch (err) {
      console.error("Error updating complaint:", err);
      if (err.response?.data?.error === "Cannot modify resolved complaint") {
        alert("❌ Cannot modify - Complaint is already resolved and locked");
      } else {
        alert("❌ Failed to update status");
      }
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

  const getDepts = () => {
    const unique = [...new Set(complaints.map((c) => c.department))];
    return unique.filter(Boolean);
  };

  const getCategoryData = () => {
    // Valid categories only
    const validCategories = [
      "Roads & Infrastructure",
      "Water & Sanitation",
      "Electricity & Power",
      "Public Safety",
      "Waste Management",
      "Noise Pollution",
      "Street Lights",
      "Health & Hygiene"
    ];
    
    const counts = {};
    complaints.forEach((c) => {
      if (validCategories.includes(c.category)) {
        counts[c.category] = (counts[c.category] || 0) + 1;
      }
    });
    
    return {
      labels: Object.keys(counts),
      datasets: [
        {
          label: "Complaints by Category",
          data: Object.values(counts),
          backgroundColor: "rgba(11, 61, 145, 0.8)",
        },
      ],
    };
  };

  const getStatusData = () => {
    return {
      labels: ["Pending", "Ongoing", "Resolved"],
      datasets: [
        {
          label: "Complaints by Status",
          data: [stats.pending, stats.inProgress, stats.resolved],
          backgroundColor: ["#FFA500", "#1E90FF", "#4CAF50"],
        },
      ],
    };
  };

  const getDepartmentData = () => {
    // Valid departments only
    const validDepartments = [
      "Roads & Infrastructure",
      "Water & Sanitation",
      "Electricity & Power",
      "Police",
      "Waste Management",
      "Environment",
      "Street Lights",
      "Health & Hygiene"
    ];
    
    const counts = {};
    complaints.forEach((c) => {
      if (validDepartments.includes(c.department)) {
        counts[c.department] = (counts[c.department] || 0) + 1;
      }
    });
    
    return {
      labels: Object.keys(counts),
      datasets: [
        {
          data: Object.values(counts),
          backgroundColor: [
            "#FF6384",
            "#36A2EB",
            "#FFCE56",
            "#4BC0C0",
            "#9966FF",
            "#FF9F40",
            "#FF6384",
            "#C9CBCF",
          ],
        },
      ],
    };
  };

  const getDepartmentStatusData = () => {
    const validDepartments = [
      "Roads & Infrastructure",
      "Water & Sanitation",
      "Electricity & Power",
      "Police",
      "Waste Management",
      "Environment",
      "Street Lights",
      "Health & Hygiene"
    ];

    const deptStats = {};
    validDepartments.forEach(dept => {
      deptStats[dept] = { pending: 0, inProgress: 0, resolved: 0 };
    });

    complaints.forEach(c => {
      if (validDepartments.includes(c.department)) {
        if (c.status === 'Pending') deptStats[c.department].pending++;
        else if (c.status === 'In Progress') deptStats[c.department].inProgress++;
        else if (c.status === 'Resolved') deptStats[c.department].resolved++;
      }
    });

    return {
      labels: Object.keys(deptStats),
      datasets: [
        {
          label: 'Pending',
          data: Object.values(deptStats).map(d => d.pending),
          backgroundColor: '#FFA500',
        },
        {
          label: 'In Progress',
          data: Object.values(deptStats).map(d => d.inProgress),
          backgroundColor: '#1E90FF',
        },
        {
          label: 'Resolved',
          data: Object.values(deptStats).map(d => d.resolved),
          backgroundColor: '#4CAF50',
        },
      ],
    };
  };

  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>
        <h2>🏛️ Admin Panel</h2>
        <button onClick={() => {
          localStorage.clear();
          navigate("/admin-login");
        }} style={styles.logoutBtn}>
          🚪 Logout
        </button>

        <div style={styles.statsBox}>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>{stats.total}</div>
            <div style={styles.statLabel}>Total</div>
          </div>
          <div style={styles.statCard}>
            <div style={{ ...styles.statNumber, color: "#FFA500" }}>
              {stats.pending}
            </div>
            <div style={styles.statLabel}>Pending</div>
          </div>
          <div style={styles.statCard}>
            <div style={{ ...styles.statNumber, color: "#1E90FF" }}>
              {stats.inProgress}
            </div>
            <div style={styles.statLabel}>Ongoing</div>
          </div>
          <div style={styles.statCard}>
            <div style={{ ...styles.statNumber, color: "#4CAF50" }}>
              {stats.resolved}
            </div>
            <div style={styles.statLabel}>Resolved</div>
          </div>
        </div>

        <button
          onClick={() => setShowAnalytics(!showAnalytics)}
          style={styles.analyticsBtn}
        >
          📊 {showAnalytics ? "Hide" : "Show"} Analytics
        </button>
      </div>

      <div style={styles.mainContent}>
        {showAnalytics ? (
          <div>
            <h2 style={styles.title}>📊 Analytics Dashboard</h2>
            <div style={styles.chartContainer}>
              <div style={styles.chart}>
                <h3>Complaints by Category</h3>
                <Bar data={getCategoryData()} options={{ responsive: true, maintainAspectRatio: true }} />
              </div>
              <div style={styles.chart}>
                <h3>Complaints by Status</h3>
                <Bar data={getStatusData()} options={{ responsive: true, maintainAspectRatio: true }} />
              </div>
            </div>
            <div style={styles.chartContainer}>
              <div style={styles.chartFull}>
                <h3>Department Distribution</h3>
                <Pie data={getDepartmentData()} options={{ responsive: true, maintainAspectRatio: true }} />
              </div>
            </div>
            <div style={{ marginTop: '20px' }}>
              <div style={{ ...styles.chartFull, maxWidth: '100%' }}>
                <h3>Department-wise Status Breakdown</h3>
                <Bar 
                  data={getDepartmentStatusData()} 
                  options={{ 
                    responsive: true, 
                    maintainAspectRatio: true,
                    scales: {
                      x: { stacked: false },
                      y: { stacked: false, beginAtZero: true }
                    },
                    plugins: {
                      legend: { position: 'top' }
                    }
                  }} 
                />
              </div>
            </div>
          </div>
        ) : (
          <>
            <h2 style={styles.title}>📋 Complaint Management</h2>

            <div style={styles.filterSection}>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                style={styles.filter}
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>

              <select
                value={filterDept}
                onChange={(e) => setFilterDept(e.target.value)}
                style={styles.filter}
              >
                <option value="All">All Departments</option>
                {getDepts().map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>

              <span style={styles.resultCount}>
                {filteredComplaints.length} results
              </span>
            </div>

            <div style={styles.complaintList}>
              {filteredComplaints.length === 0 ? (
                <div style={styles.emptyState}>
                  <p>No complaints found</p>
                </div>
              ) : (
                filteredComplaints.map((complaint) => (
                  <div
                    key={complaint._id}
                    style={styles.complaintCard}
                    onClick={() => setSelectedComplaint(complaint)}
                  >
                    <div style={styles.complaintHeader}>
                      <strong>{complaint.text.substring(0, 50)}...</strong>
                      <span
                        style={{
                          ...styles.statusBadge,
                          backgroundColor: getStatusColor(complaint.status),
                        }}
                      >
                        {complaint.status}
                      </span>
                    </div>
                    <div style={styles.complaintMeta}>
                      <small>
                        📂 {complaint.category} | 🏢 {complaint.department} | 👤{" "}
                        {complaint.user?.name}
                      </small>
                    </div>
                    <small style={styles.timestamp}>
                      {new Date(complaint.createdAt).toLocaleDateString()} •{" "}
                      {new Date(complaint.createdAt).toLocaleTimeString()}
                    </small>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>

      {selectedComplaint && (
        <div style={styles.modal} onClick={() => setSelectedComplaint(null)}>
          <div
            style={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedComplaint(null)}
              style={styles.closeBtn}
            >
              ✕
            </button>

            <h3>{selectedComplaint.text}</h3>

            <div style={styles.detailGrid}>
              <div>
                <strong>Category:</strong>
                <p>{selectedComplaint.category}</p>
              </div>
              <div>
                <strong>Department:</strong>
                <p>{selectedComplaint.department}</p>
              </div>
              <div>
                <strong>Status:</strong>
                <p>{selectedComplaint.status}</p>
              </div>
              <div>
                <strong>Submitted By:</strong>
                <p>
                  {selectedComplaint.user?.name || "Unknown"} (
                  {selectedComplaint.user?.email})
                </p>
              </div>
              <div>
                <strong>Location:</strong>
                <p>
                  {selectedComplaint.location?.address || "N/A"}<br/>
                  GPS: {selectedComplaint.location?.lat?.toFixed(6) || "N/A"}, {selectedComplaint.location?.lng?.toFixed(6) || "N/A"}
                </p>
                {selectedComplaint.location?.lat && selectedComplaint.location?.lng && (
                  <a
                    href={`https://www.google.com/maps?q=${selectedComplaint.location.lat},${selectedComplaint.location.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={styles.mapLink}
                  >
                    🗺️ View on Google Maps
                  </a>
                )}
              </div>
              <div>
                <strong>Submitted:</strong>
                <p>
                  {new Date(selectedComplaint.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            <div style={styles.actionSection}>
              {selectedComplaint.isLocked ? (
                <div style={styles.lockedBanner}>
                  🔒 This complaint is resolved and locked. Status cannot be changed.
                </div>
              ) : (
                <div>
                  <label style={styles.label}>Update Status:</label>
                  <select
                    value={selectedComplaint.status}
                    onChange={(e) =>
                      updateComplaintStatus(
                        selectedComplaint._id,
                        e.target.value,
                      )
                    }
                    style={styles.statusSelect}
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                  <p style={styles.warningText}>
                    ⚠️ Once marked as "Resolved", status cannot be changed
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
  },
  sidebar: {
    width: "280px",
    backgroundColor: "#0B3D91",
    color: "white",
    padding: "20px",
    overflowY: "auto",
  },
  statsBox: {
    marginTop: "30px",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
  },
  statCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: "15px",
    borderRadius: "8px",
    textAlign: "center",
  },
  statNumber: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "white",
  },
  statLabel: {
    fontSize: "12px",
    marginTop: "5px",
  },
  logoutBtn: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#d32f2f",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginBottom: "10px",
  },
  analyticsBtn: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "20px",
  },
  mainContent: {
    flex: 1,
    padding: "30px",
  },
  title: {
    color: "#0B3D91",
    marginBottom: "20px",
  },
  chartContainer: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginTop: "20px",
  },
  chart: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  chartFull: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    maxWidth: "600px",
    margin: "0 auto",
  },
  filterSection: {
    display: "flex",
    gap: "15px",
    marginBottom: "20px",
    alignItems: "center",
  },
  filter: {
    padding: "8px 12px",
    borderRadius: "5px",
    border: "1px solid #ddd",
    fontSize: "14px",
  },
  resultCount: {
    color: "#666",
    fontSize: "14px",
    marginLeft: "10px",
  },
  complaintList: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "15px",
  },
  complaintCard: {
    backgroundColor: "white",
    padding: "15px",
    borderRadius: "8px",
    border: "1px solid #e0e0e0",
    cursor: "pointer",
    transition: "all 0.3s",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  complaintHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
  },
  statusBadge: {
    padding: "4px 10px",
    borderRadius: "20px",
    color: "white",
    fontSize: "12px",
  },
  complaintMeta: {
    color: "#666",
    marginBottom: "8px",
  },
  timestamp: {
    color: "#999",
  },
  emptyState: {
    gridColumn: "1 / -1",
    textAlign: "center",
    padding: "40px",
    color: "#999",
  },
  modal: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "10px",
    maxWidth: "500px",
    width: "90%",
    maxHeight: "80vh",
    overflowY: "auto",
    position: "relative",
  },
  closeBtn: {
    position: "absolute",
    top: "10px",
    right: "10px",
    backgroundColor: "transparent",
    border: "none",
    fontSize: "20px",
    cursor: "pointer",
  },
  detailGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "15px",
    margin: "20px 0",
  },
  label: {
    display: "block",
    marginBottom: "5px",
    fontWeight: "bold",
  },
  statusSelect: {
    width: "100%",
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ddd",
  },
  actionSection: {
    marginTop: "20px",
    paddingTop: "20px",
    borderTop: "1px solid #eee",
  },
  mapLink: {
    display: "inline-block",
    marginTop: "8px",
    padding: "6px 12px",
    backgroundColor: "#4CAF50",
    color: "white",
    textDecoration: "none",
    borderRadius: "4px",
    fontSize: "13px",
  },
  lockedBanner: {
    padding: "15px",
    backgroundColor: "#fff3cd",
    color: "#856404",
    borderRadius: "6px",
    border: "1px solid #ffc107",
    textAlign: "center",
    fontWeight: "500",
  },
  warningText: {
    marginTop: "10px",
    fontSize: "12px",
    color: "#ff9800",
    fontStyle: "italic",
  },
};

export default Admin;
