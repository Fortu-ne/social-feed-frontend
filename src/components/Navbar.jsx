import { useAuth } from '../context/AuthContext';
import { useState,useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, User, Home } from 'lucide-react';
import { profileAPI } from '../services/api';

function Navbar() {
  const {  logout } = useAuth();
  const { user: currentUser } = useAuth();

    const [profile, setProfile] = useState(null);


      useEffect(() => {
    loadProfile();
  }, [currentUser?.id]);

const loadProfile = async () => {
  try {
   
    const data = currentUser?.id 
      ? await profileAPI.getMe() 
      : await profileAPI.getProfile(id);
    let profileData = data.data;
    
    setProfile(profileData);
  
  } catch (err) {
    console.error('❌ Failed to load profile:', err);
    setProfile(null);
  }
};

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>Social Feed</Link>
        

        
        <div style={styles.userSection}>
          <div style={styles.userInfo}>
            <Link to="/profile" style={styles.navLink}>
            <img
              src={profile?.profile_url || `https://ui-avatars.com/api/?name=${profile?.username}`}
              alt={profile?.username}
              style={styles.userAvatar}
            />
            <span style={styles.username}>{profile?.username}</span>
            </Link>
          </div>
          <button onClick={logout} style={styles.logoutBtn}>
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    backgroundColor: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 10
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '16px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#667eea',
    textDecoration: 'none',
    margin: 0
  },
  navLinks: {
    display: 'flex',
    gap: '24px'
  },
  navLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: '#666',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'color 0.2s'
  },
  userSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  userAvatar: {
    width: '32px',
    height: '32px',
    borderRadius: '50%'
  },
  username: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#333'
  },
  logoutBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#e53e3e',
    padding: '8px',
    display: 'flex',
    alignItems: 'center',
    borderRadius: '8px',
    transition: 'background-color 0.2s'
  }
};

export default Navbar;