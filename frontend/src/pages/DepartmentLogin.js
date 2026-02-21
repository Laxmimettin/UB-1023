import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function DepartmentLogin() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [department, setDepartment] = useState('');
  const [error, setError] = useState('');
  const [token, setToken] = useState('');
  const navigate = useNavigate();

  const departments = [
    'Roads & Infrastructure',
    'Water & Sanitation',
    'Electricity & Power',
    'Police',
    'Waste Management',
    'Environment',
    'Street Lights',
    'Health & Hygiene',
  ];

  const authenticate = async () => {
    try {
      setError('');

      if (!email || !password) {
        setError('Please enter email and password ❌');
        return;
      }

      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      });

      if (res.data.role !== 'department') {
        setError('Access Denied: Department credentials required ❌');
        return;
      }

      setToken(res.data.token);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid Credentials ❌');
    }
  };

  const selectDepartment = () => {
    if (!department) {
      setError('Please select a department ❌');
      return;
    }

    localStorage.setItem('token', token);
    localStorage.setItem('role', 'department');
    localStorage.setItem('department', department);
    navigate('/department');
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>🏢 Department Login</h2>
        
        {step === 1 ? (
          <>
            <p style={{ fontSize: '13px', color: '#666', marginBottom: '20px' }}>
              Step 1: Enter your department credentials
            </p>

            {error && <p style={styles.error}>{error}</p>}

            <div style={styles.inputGroup}>
              <input
                type="email"
                placeholder="Department Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
              />
            </div>

            <button onClick={authenticate} style={styles.button}>
              Next →
            </button>
          </>
        ) : (
          <>
            <p style={{ fontSize: '13px', color: '#666', marginBottom: '20px' }}>
              Step 2: Select your department
            </p>

            {error && <p style={styles.error}>{error}</p>}

            <div style={styles.inputGroup}>
              <label style={{ display: 'block', textAlign: 'left', marginBottom: '8px', fontWeight: '600' }}>
                Select Department
              </label>
              <select 
                value={department} 
                onChange={(e) => setDepartment(e.target.value)}
                style={styles.select}
              >
                <option value="">-- Choose Department --</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            <button onClick={selectDepartment} style={styles.button}>
              Access Dashboard
            </button>

            <button onClick={() => setStep(1)} style={styles.backButton}>
              ← Back
            </button>
          </>
        )}

        <p style={{ marginTop: '15px', fontSize: '14px' }}>
          <a href="/login-selection">← Back to Login Selection</a>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(to right, #2c3e50, #3498db)',
  },
  card: {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '10px',
    width: '400px',
    textAlign: 'center',
    boxShadow: '0 5px 20px rgba(0,0,0,0.3)',
  },
  inputGroup: {
    marginBottom: '15px',
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '2px solid #ddd',
    borderRadius: '5px',
    fontSize: '14px',
    boxSizing: 'border-box',
  },
  select: {
    width: '100%',
    padding: '12px',
    border: '2px solid #ddd',
    borderRadius: '5px',
    fontSize: '14px',
    boxSizing: 'border-box',
    cursor: 'pointer',
  },
  button: {
    width: '100%',
    padding: '14px',
    backgroundColor: '#2c3e50',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '16px',
    marginBottom: '10px',
  },
  backButton: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  error: {
    color: 'red',
    marginBottom: '15px',
    fontSize: '14px',
    padding: '10px',
    background: '#f8d7da',
    borderRadius: '5px',
  },
};

export default DepartmentLogin;
