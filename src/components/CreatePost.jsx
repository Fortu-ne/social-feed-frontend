import { useState } from 'react';
import { postAPI } from '../services/api';
import { Image, X } from 'lucide-react';

function CreatePost({ onPostCreated }) {
  const [content, setContent] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be less than 5MB');
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setError('');
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  
 
  if (!content.trim() && !imageFile) {
    setError('Please add text or select an image');
    return;
  }

  setLoading(true);
  setError('');

  try {
    const formData = new FormData();

    if (content.trim()) {
      formData.append('content', content.trim());
    }
    
    if (imageFile) {
      formData.append('image', imageFile);
    }

 
    const data = await postAPI.createPost(formData);
    
    setContent('');
    setImageFile(null);
    setImagePreview(null);
    onPostCreated(data.data || data.post);
  } catch (err) {
    console.error('Post creation error:', err);
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

  return (
    <div style={styles.container}>
      {error && <div style={styles.error}>{error}</div>}
      
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="What's on your mind?"
        style={styles.textarea}
        rows="3"
      />
      
      {imagePreview && (
        <div style={styles.imagePreview}>
          <img src={imagePreview} alt="Preview" style={styles.previewImg} />
          <button
            onClick={handleRemoveImage}
            style={styles.removeBtn}
            type="button"
          >
            <X size={20} />
          </button>
        </div>
      )}
      
      <div style={styles.buttonContainer}>
        <label style={styles.imageButton}>
          <Image size={20} />
          <span>Add Photo</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            style={{ display: 'none' }}
          />
        </label>
        
        <button
          onClick={handleSubmit}
          disabled={loading || (!content.trim() && !imageFile)}
          style={{
            ...styles.postButton,
            opacity: loading || (!content.trim() && !imageFile) ? 0.5 : 1
          }}
        >
          {loading ? 'Posting...' : 'Post'}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '20px',
    marginBottom: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  error: {
    backgroundColor: '#fee',
    color: '#c33',
    padding: '10px',
    borderRadius: '8px',
    marginBottom: '12px',
    fontSize: '14px'
  },
  textarea: {
    width: '100%',
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '14px',
    resize: 'none',
    boxSizing: 'border-box',
    fontFamily: 'inherit'
  },
  imagePreview: {
    marginTop: '12px',
    position: 'relative'
  },
  previewImg: {
    maxWidth: '100%',
    maxHeight: '300px',
    borderRadius: '8px',
    objectFit: 'cover'
  },
  removeBtn: {
    position: 'absolute',
    top: '10px',
    right: '10px',
    backgroundColor: 'rgba(0,0,0,0.7)',
    color: 'white',
    border: 'none',
    borderRadius: '50%',
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer'
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '12px',
    gap: '12px'
  },
  imageButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 16px',
    backgroundColor: '#f0f0f0',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    color: '#666',
    transition: 'background-color 0.2s'
  },
  postButton: {
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    padding: '10px 24px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer'
  }
};

export default CreatePost;