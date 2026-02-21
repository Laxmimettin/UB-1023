import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function DepartmentDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [filteredComplaints, setFilteredComplaints] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [department, setDepartment] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const dept = localStorage.getItem('department');
    
    if (!token || !dept) {
      navigate('/');
      return;
    }
    
    setDepartment(dept);
    fetchComplaints(dept);
  }, [navigate]);

  const fetchComplaints = async (dept) => {
    try {
      const res = await axios.get('http://localhost:5000/api/complaints');
      const deptComplaints = res.data.filter(c => c.department === dept);
      setComplaints(deptComplaints);
      setFilteredComplaints(deptComplaints);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (statusFilter === 'All') {
      setFilteredComplaints(complaints);
    } else {
      setFilteredComplaints(complaints.filter(c => c.status === statusFilter));
    }
  }, [statusFilter, complaints]);

  const updateStatus = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/complaints/${id}`, { status: newStatus });
      fetchComplaints(department);
      alert(`✅ Status updated to: ${newStatus}`);
    } catch (err) {
      alert('❌ Failed to update status');
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate('/');
  };

  const stats = {
    total: complaints.length,
    pending: complaints.filter(c => c.status === 'Pending').length,
    inProgress: complaints.filter(c => c.status === 'In Progress').length,
    resolved: complaints.filter(c => c.status === 'Resolved').length,
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f5f5' }}>
      {/* Sidebar */}
      <div style={{ width: '250px', background: '#1a237e', color: 'white', padding: '20px' }}>
        <h2 style={{ marginBottom: '30px' }}>🏢 {department}</h2>
        
        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '15px' }}>Statistics</h3>
          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '10px', borderRadius: '8px', marginBottom: '10px' }}>
            <div>Total: {stats.total}</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '10px', borderRadius: '8px', marginBottom: '10px' }}>
            <div>Pending: {stats.pending}</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '10px', borderRadius: '8px', marginBottom: '10px' }}>
            <div>In Progress: {stats.inProgress}</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '10px', borderRadius: '8px' }}>
            <div>Resolved: {stats.resolved}</div>
          </div>
        </div>

        <button onClick={logout} style={{ width: '100%', padding: '10px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          🚪 Logout
        </button>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '30px' }}>
        <h1 style={{ marginBottom: '20px' }}>Department Dashboard</h1>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ marginRight: '10px', fontWeight: '600' }}>Filter by Status:</label>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ padding: '8px', borderRadius: '5px', border: '1px solid #ddd' }}>
            <option>All</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>
          <span style={{ marginLeft: '15px', color: '#666' }}>({filteredComplaints.length} results)</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
          {filteredComplaints.map(complaint => (
            <div key={complaint._id} style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <div style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>
                {new Date(complaint.createdAt).toLocaleDateString()}
              </div>
              <div style={{ marginBottom: '10px', fontWeight: '600', fontSize: '15px' }}>{complaint.text}</div>
              <div style={{ marginBottom: '10px', fontSize: '13px', color: '#666' }}>
                <strong>Category:</strong> {complaint.category}
              </div>
              <div style={{ marginBottom: '10px', fontSize: '13px', color: '#666' }}>
                <strong>Submitted by:</strong> {complaint.user?.name}
              </div>
              <div style={{ marginBottom: '15px' }}>
                <span style={{ padding: '5px 10px', borderRadius: '5px', fontSize: '12px', background: complaint.status === 'Pending' ? '#fff3cd' : complaint.status === 'In Progress' ? '#cfe2ff' : '#d1e7dd' }}>
                  Current: {complaint.status}
                </span>
              </div>
              <div style={{ borderTop: '1px solid #eee', paddingTop: '15px' }}>
                <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '10px' }}>Update Status:</div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button 
                    onClick={() => updateStatus(complaint._id, 'Pending')} 
                    style={{ flex: 1, padding: '8px', background: '#ffc107', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '12px', fontWeight: '500' }}
                  >
                    ⏳ Pending
                  </button>
                  <button 
                    onClick={() => updateStatus(complaint._id, 'In Progress')} 
                    style={{ flex: 1, padding: '8px', background: '#0d6efd', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '12px', fontWeight: '500' }}
                  >
                    🔄 Ongoing
                  </button>
                  <button 
                    onClick={() => updateStatus(complaint._id, 'Resolved')} 
                    style={{ flex: 1, padding: '8px', background: '#198754', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '12px', fontWeight: '500' }}
                  >
                    ✅ Resolved
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredComplaints.length === 0 && (
          <div style={{ textAlign: 'center', padding: '50px', color: '#666' }}>
            No complaints found
          </div>
        )}
      </div>
    </div>
  );
}

export default DepartmentDashboard;
