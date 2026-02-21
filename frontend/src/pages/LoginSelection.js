import { useNavigate } from 'react-router-dom';

function LoginSelection() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.title}>Choose Login Type</h1>
        <p style={styles.subtitle}>Select your role to continue</p>

        <div style={styles.cardGrid}>
          <div style={styles.card} onClick={() => navigate('/login')}>
            <div style={styles.cardIcon}>👤</div>
            <h3 style={styles.cardTitle}>User Login</h3>
            <p style={styles.cardText}>Submit and track your complaints</p>
            <button style={styles.cardButton}>Login as User →</button>
          </div>

          <div style={styles.card} onClick={() => navigate('/admin-login')}>
            <div style={styles.cardIcon}>👨‍💼</div>
            <h3 style={styles.cardTitle}>Admin Login</h3>
            <p style={styles.cardText}>Manage all complaints and departments</p>
            <button style={styles.cardButton}>Login as Admin →</button>
          </div>

          <div style={styles.card} onClick={() => navigate('/department-login')}>
            <div style={styles.cardIcon}>🏢</div>
            <h3 style={styles.cardTitle}>Department Login</h3>
            <p style={styles.cardText}>Update complaint status for your department</p>
            <button style={styles.cardButton}>Login as Department →</button>
          </div>
        </div>

        <button onClick={() => navigate('/')} style={styles.backButton}>
          ← Back to Home
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
  },
  content: {
    maxWidth: '1200px',
    width: '100%',
    textAlign: 'center',
  },
  title: {
    fontSize: '48px',
    fontWeight: '700',
    color: 'white',
    marginBottom: '10px',
  },
  subtitle: {
    fontSize: '20px',
    color: 'rgba(255,255,255,0.9)',
    marginBottom: '60px',
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '30px',
    marginBottom: '40px',
  },
  card: {
    background: 'white',
    padding: '40px',
    borderRadius: '16px',
    cursor: 'pointer',
    transition: 'all 0.3s',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
  },
  cardIcon: {
    fontSize: '64px',
    marginBottom: '20px',
  },
  cardTitle: {
    fontSize: '24px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '12px',
  },
  cardText: {
    fontSize: '16px',
    color: '#666',
    marginBottom: '24px',
    lineHeight: '1.5',
  },
  cardButton: {
    width: '100%',
    padding: '14px',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
  backButton: {
    padding: '14px 40px',
    background: 'rgba(255,255,255,0.2)',
    color: 'white',
    border: '2px solid white',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
};

export default LoginSelection;
