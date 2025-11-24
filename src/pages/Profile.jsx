import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { profileAPI } from '../services/api';
import Navbar from '../components/Navbar';
import PostCard from '../components/PostCard';
import { Camera, Edit2 } from 'lucide-react';

function Profile() {
  const { id } = useParams(); 
  const { user: currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editData, setEditData] = useState({ username: '', bio: '' });

  const isOwnProfile = !id || parseInt(id) === currentUser?.id;

  useEffect(() => {
    loadProfile();
  }, [id]);

const loadProfile = async () => {
  try {
   
    const data = isOwnProfile 
      ? await profileAPI.getMe() 
      : await profileAPI.getProfile(id);

    let profileData;
    
  
     if (data.data) {

      profileData = data.data;
    }  else {
      throw new Error('Invalid response format');
    }

    if (!profileData || !profileData.username) {
      throw new Error('No valid profile data');
    }
    
    setProfile(profileData);
    setEditData({
      username: profileData.username,
      bio: profileData.bio || ''
    });
  } catch (err) {
    console.error('❌ Failed to load profile:', err);
    setProfile(null);
  } finally {
    setLoading(false);
  }
};

  const handleProfilePictureChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const data = await profileAPI.updateProfilePicture(file);
      setProfile({ ...profile, profile_url: data.data.profile_url });
    } catch (err) {
      console.error('Failed to update profile picture:', err);
      alert('Failed to update profile picture');
    }
  };

  const handleSaveProfile = async () => {
    try {
      const data = await profileAPI.updateProfile(editData);
      setProfile({ ...profile, ...data.data });
      setEditing(false);
    } catch (err) {
      console.error('Failed to update profile:', err);
      alert('Failed to update profile: ' + err.message);
    }
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <Navbar />
        <div style={styles.loading}>Loading profile...</div>
      </div>
    );
  }

  
  if (!profile) {
    return (
      <div style={styles.container}>
        <Navbar />
        <div style={styles.error}>Profile not found</div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <Navbar />
      
      <div style={styles.content}>
        {/* Profile Header */}
        <div style={styles.profileCard}>
          <div style={styles.profileHeader}>
            <div style={styles.avatarContainer}>
              <img
                src={profile.profile_url || `https://ui-avatars.com/api/?name=${profile.username}&size=150&background=667eea&color=fff`}
                alt={profile.username}
                style={styles.avatar}
              />
              {isOwnProfile && (
                <label style={styles.cameraButton}>
                  <Camera size={20} />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleProfilePictureChange}
                    style={{ display: 'none' }}
                  />
                </label>
              )}
            </div>

            <div style={styles.profileInfo}>
              {editing ? (
                <div style={styles.editForm}>
                  <input
                    type="text"
                    value={editData.username}
                    onChange={(e) => setEditData({ ...editData, username: e.target.value })}
                    style={styles.editInput}
                    placeholder="Username"
                  />
                  <textarea
                    value={editData.bio}
                    onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                    style={styles.editTextarea}
                    placeholder="Bio"
                    rows="3"
                  />
                  <div style={styles.editButtons}>
                    <button onClick={handleSaveProfile} style={styles.saveButton}>
                      Save
                    </button>
                    <button onClick={() => setEditing(false)} style={styles.cancelButton}>
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div style={styles.nameRow}>
                    <h1 style={styles.username}>{profile.username}</h1>
                    {isOwnProfile && (
                      <button onClick={() => setEditing(true)} style={styles.editButton}>
                        <Edit2 size={18} />
                        <span>Edit Profile</span>
                      </button>
                    )}
                  </div>
                  <p style={styles.bio}>{profile.bio || 'No bio yet'}</p>
                  <div style={styles.stats}>
                    <div style={styles.stat}>
                      <span style={styles.statNumber}>{profile.post_count || 0}</span>
                      <span style={styles.statLabel}>Posts</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* User's Posts */}
        <div style={styles.postsSection}>
          <h2 style={styles.sectionTitle}>Posts</h2>
          {profile.posts && profile.posts.length > 0 ? (
            profile.posts.map((post) => (
              <PostCard
                key={post.id}
                post={{
                  ...post,
                  username: profile.username,
                  profile_url: profile.profile_url
                }}
                onLike={() => {}}
              />
            ))
          ) : (
            <div style={styles.noPosts}>
              {isOwnProfile ? "You haven't posted anything yet" : "No posts yet"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5'
  },
  content: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px'
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
    color: '#999'
  },
  error: {
    textAlign: 'center',
    padding: '40px',
    color: '#e53e3e'
  },
  profileCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '32px',
    marginBottom: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  profileHeader: {
    display: 'flex',
    gap: '24px',
    alignItems: 'flex-start'
  },
  avatarContainer: {
    position: 'relative'
  },
  avatar: {
    width: '150px',
    height: '150px',
    borderRadius: '50%',
    objectFit: 'cover'
  },
  cameraButton: {
    position: 'absolute',
    bottom: '5px',
    right: '5px',
    backgroundColor: '#667eea',
    color: 'white',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
  },
  profileInfo: {
    flex: 1
  },
  nameRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '12px'
  },
  username: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#333',
    margin: 0
  },
  editButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    backgroundColor: '#f0f0f0',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500'
  },
  bio: {
    fontSize: '16px',
    color: '#666',
    marginBottom: '20px',
    lineHeight: '1.5'
  },
  stats: {
    display: 'flex',
    gap: '32px'
  },
  stat: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  statNumber: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#333'
  },
  statLabel: {
    fontSize: '14px',
    color: '#999'
  },
  editForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  editInput: {
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '14px'
  },
  editTextarea: {
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '14px',
    resize: 'vertical',
    fontFamily: 'inherit'
  },
  editButtons: {
    display: 'flex',
    gap: '12px'
  },
  saveButton: {
    padding: '10px 20px',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600'
  },
  cancelButton: {
    padding: '10px 20px',
    backgroundColor: '#f0f0f0',
    color: '#666',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600'
  },
  postsSection: {
    marginTop: '20px'
  },
  sectionTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '16px'
  },
  noPosts: {
    textAlign: 'center',
    padding: '40px',
    backgroundColor: 'white',
    borderRadius: '12px',
    color: '#999'
  }
};

export default Profile;