import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

function Welcome() {
  const navigate = useNavigate();
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.logo}>
          <span style={styles.logoIcon}>🏙️</span>
          <span style={styles.logoText}>Smart City</span>
        </div>
        <div style={styles.headerButtons}>
          <button onClick={() => navigate('/register')} style={styles.headerBtn}>Sign Up</button>
          <button onClick={() => navigate('/login-selection')} style={styles.headerBtnPrimary}>Login</button>
        </div>
      </header>

      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={{...styles.heroContent, opacity: animate ? 1 : 0, transform: animate ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.8s ease'}}>
          <h1 style={styles.heroTitle}>Welcome to Smart City</h1>
          <p style={styles.heroSubtitle}>Your Voice Matters. Report Issues, Track Progress, Build Better Communities.</p>
          <div style={styles.heroButtons}>
            <button onClick={() => navigate('/register')} style={styles.ctaButton}>
              Get Started →
            </button>
            <button onClick={() => navigate('/login-selection')} style={styles.ctaButtonOutline}>
              Login
            </button>
          </div>
        </div>
        <div style={{...styles.heroImage, opacity: animate ? 1 : 0, transform: animate ? 'scale(1)' : 'scale(0.9)', transition: 'all 1s ease 0.3s'}}>
          <div style={styles.imageCircle}>
            <span style={styles.imageIcon}>🏛️</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={styles.features}>
        <h2 style={styles.sectionTitle}>How It Works</h2>
        <div style={styles.featureGrid}>
          <div style={{...styles.featureCard, animationDelay: '0s'}}>
            <div style={styles.featureIcon}>📝</div>
            <h3 style={styles.featureTitle}>Submit Complaints</h3>
            <p style={styles.featureText}>Report issues via text or voice in any language</p>
          </div>
          <div style={{...styles.featureCard, animationDelay: '0.2s'}}>
            <div style={styles.featureIcon}>🤖</div>
            <h3 style={styles.featureTitle}>Auto-Categorized</h3>
            <p style={styles.featureText}>AI automatically routes to the right department</p>
          </div>
          <div style={{...styles.featureCard, animationDelay: '0.4s'}}>
            <div style={styles.featureIcon}>📊</div>
            <h3 style={styles.featureTitle}>Track Progress</h3>
            <p style={styles.featureText}>Monitor status updates in real-time</p>
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section style={styles.departments}>
        <h2 style={styles.sectionTitle}>Our Departments</h2>
        <div style={styles.deptGrid}>
          {['🛣️ Roads', '💧 Water', '⚡ Electricity', '👮 Police', '🗑️ Waste', '🌳 Environment', '💡 Lights', '🏥 Health'].map((dept, i) => (
            <div key={i} style={{...styles.deptCard, animationDelay: `${i * 0.1}s`}}>
              {dept}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.cta}>
        <h2 style={styles.ctaTitle}>Ready to Make a Difference?</h2>
        <p style={styles.ctaText}>Join thousands of citizens building a better city</p>
        <button onClick={() => navigate('/register')} style={styles.ctaButtonLarge}>
          Create Account
        </button>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div style={styles.footerSection}>
            <h4 style={styles.footerTitle}>Quick Links</h4>
            <a href="/login-selection" style={styles.footerLink}>Login</a>
            <a href="/admin-login" style={styles.footerLink}>Admin Login</a>
            <a href="/department-login" style={styles.footerLink}>Department Login</a>
          </div>
          <div style={styles.footerSection}>
            <h4 style={styles.footerTitle}>Contact</h4>
            <p style={styles.footerText}>📧 support@smartcity.com</p>
            <p style={styles.footerText}>📞 1800-SMART-CITY</p>
          </div>
        </div>
        <div style={styles.footerBottom}>
          <p>© 2026 Smart City. All rights reserved.</p>
        </div>
      </footer>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .feature-card, .dept-card {
          animation: fadeInUp 0.6s ease forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: '#ffffff',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 60px',
    background: 'white',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logoIcon: {
    fontSize: '32px',
  },
  logoText: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#0B3D91',
  },
  headerButtons: {
    display: 'flex',
    gap: '15px',
  },
  headerBtn: {
    padding: '10px 24px',
    background: 'transparent',
    border: '2px solid #0B3D91',
    color: '#0B3D91',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '14px',
    transition: 'all 0.3s',
  },
  headerBtnPrimary: {
    padding: '10px 24px',
    background: '#0B3D91',
    border: 'none',
    color: 'white',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '14px',
    transition: 'all 0.3s',
  },
  hero: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '60px',
    padding: '100px 60px',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
  },
  heroContent: {
    maxWidth: '600px',
  },
  heroTitle: {
    fontSize: '56px',
    fontWeight: '800',
    color: '#0B3D91',
    marginBottom: '20px',
    lineHeight: '1.2',
  },
  heroSubtitle: {
    fontSize: '20px',
    color: '#555',
    marginBottom: '40px',
    lineHeight: '1.6',
  },
  heroButtons: {
    display: 'flex',
    gap: '20px',
  },
  ctaButton: {
    padding: '16px 40px',
    background: '#0B3D91',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s',
    boxShadow: '0 4px 15px rgba(11,61,145,0.3)',
  },
  ctaButtonOutline: {
    padding: '16px 40px',
    background: 'transparent',
    color: '#0B3D91',
    border: '2px solid #0B3D91',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
  heroImage: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageCircle: {
    width: '400px',
    height: '400px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 20px 60px rgba(102,126,234,0.4)',
  },
  imageIcon: {
    fontSize: '150px',
  },
  features: {
    padding: '80px 60px',
    background: 'white',
  },
  sectionTitle: {
    fontSize: '42px',
    fontWeight: '700',
    color: '#0B3D91',
    textAlign: 'center',
    marginBottom: '60px',
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '40px',
  },
  featureCard: {
    padding: '40px',
    background: '#f8f9fa',
    borderRadius: '16px',
    textAlign: 'center',
    transition: 'all 0.3s',
    border: '2px solid transparent',
    className: 'feature-card',
  },
  featureIcon: {
    fontSize: '64px',
    marginBottom: '20px',
  },
  featureTitle: {
    fontSize: '22px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '12px',
  },
  featureText: {
    fontSize: '16px',
    color: '#666',
    lineHeight: '1.6',
  },
  departments: {
    padding: '80px 60px',
    background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
  },
  deptGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '20px',
  },
  deptCard: {
    padding: '30px',
    background: 'white',
    borderRadius: '12px',
    textAlign: 'center',
    fontSize: '18px',
    fontWeight: '600',
    color: '#0B3D91',
    boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
    transition: 'all 0.3s',
    className: 'dept-card',
  },
  cta: {
    padding: '100px 60px',
    background: '#0B3D91',
    textAlign: 'center',
  },
  ctaTitle: {
    fontSize: '42px',
    fontWeight: '700',
    color: 'white',
    marginBottom: '20px',
  },
  ctaText: {
    fontSize: '20px',
    color: 'rgba(255,255,255,0.9)',
    marginBottom: '40px',
  },
  ctaButtonLarge: {
    padding: '18px 50px',
    background: 'white',
    color: '#0B3D91',
    border: 'none',
    borderRadius: '10px',
    fontSize: '18px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s',
    boxShadow: '0 4px 20px rgba(255,255,255,0.3)',
  },
  footer: {
    background: '#1a1a1a',
    color: 'white',
    padding: '60px 60px 20px',
  },
  footerContent: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '60px',
    marginBottom: '40px',
  },
  footerSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  footerTitle: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '8px',
  },
  footerLink: {
    color: 'rgba(255,255,255,0.7)',
    textDecoration: 'none',
    fontSize: '14px',
    transition: 'color 0.3s',
  },
  footerText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: '14px',
    margin: 0,
  },
  footerBottom: {
    borderTop: '1px solid rgba(255,255,255,0.1)',
    paddingTop: '20px',
    textAlign: 'center',
    color: 'rgba(255,255,255,0.5)',
    fontSize: '14px',
  },
};

export default Welcome;
