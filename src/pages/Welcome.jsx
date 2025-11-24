import { Link } from 'react-router-dom';
import { MessageCircle, Heart, Image, Users } from 'lucide-react';

function Welcome() {
  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.title}>Welcome to Social Feed</h1>
        <p style={styles.subtitle}>
          Connect, share, and engage with your community
        </p>
        
        <div style={styles.buttonGroup}>
          <Link to="/login" style={styles.primaryButton}>
            Get Started
          </Link>
          <Link to="/register" style={styles.secondaryButton}>
            Create Account
          </Link>
        </div>
      </div>
      
      <div style={styles.features}>
        <div style={styles.feature}>
          <div style={styles.featureIcon}>
            <MessageCircle size={32} />
          </div>
          <h3>Share Your Thoughts</h3>
          <p>Post updates and share what's on your mind</p>
        </div>
        
        <div style={styles.feature}>
          <div style={styles.featureIcon}>
            <Image size={32} />
          </div>
          <h3>Share Photos</h3>
          <p>Upload and share your favorite moments</p>
        </div>
        
        <div style={styles.feature}>
          <div style={styles.featureIcon}>
            <Heart size={32} />
          </div>
          <h3>Engage</h3>
          <p>Like and comment on posts you love</p>
        </div>
        
        <div style={styles.feature}>
          <div style={styles.featureIcon}>
            <Users size={32} />
          </div>
          <h3>Connect</h3>
          <p>Build your community and stay connected</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px'
  },
  hero: {
    textAlign: 'center',
    color: 'white',
    marginBottom: '60px'
  },
  title: {
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '16px'
  },
  subtitle: {
    fontSize: '20px',
    opacity: 0.9,
    marginBottom: '32px'
  },
  buttonGroup: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center'
  },
  primaryButton: {
    backgroundColor: 'white',
    color: '#667eea',
    padding: '14px 32px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '16px',
    transition: 'transform 0.2s'
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    color: 'white',
    padding: '14px 32px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '16px',
    border: '2px solid white',
    transition: 'transform 0.2s'
  },
  features: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '24px',
    maxWidth: '1200px',
    width: '100%'
  },
  feature: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    backdropFilter: 'blur(10px)',
    padding: '32px',
    borderRadius: '12px',
    textAlign: 'center',
    color: 'white'
  },
  featureIcon: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 16px'
  }
};

export default Welcome;