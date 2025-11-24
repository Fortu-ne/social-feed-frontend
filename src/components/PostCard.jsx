import { useState ,useEffect} from 'react';
import { Heart, MessageCircle, Send } from 'lucide-react';
import { commentAPI, postAPI } from '../services/api';
import { Link } from 'react-router-dom';

function PostCard({ post, onLike }) {
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [loadingComments, setLoadingComments] = useState(false);
  const [addingComment, setAddingComment] = useState(false);

  
   const [profile, setProfile] = useState(null);
 
   
  
  
        useEffect(() => {
      loadProfile();
    }, [post?.user_id]);
  
  const loadProfile = async () => {
    try {
     
      const data = await postAPI.getPostUser(post.user_id);
      let profileData = data;

        

      setProfile(profileData);
    
    } catch (err) {
      console.error('❌ Failed to load profile:', err);
      setProfile(null);
    }
  };


   

  const handleLike = () => {
    onLike(post.id);
  };

  const loadComments = async () => {
    if (comments.length > 0) {
      setShowComments(!showComments);
      return;
    }

    setLoadingComments(true);
    try {
      const data = await commentAPI.getComments(post.id);
  
  
      setComments(data.data || data.comments || []);
      setShowComments(true);
    } catch (err) {
      console.error('Failed to load comments:', err);
    } finally {
      setLoadingComments(false);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setAddingComment(true);
    try {
      const data = await commentAPI.addComment(post.id, commentText.trim());
      const newComment = data.data || data.comment;
      setComments([...comments, newComment]);
      setCommentText('');
      post.comment_count = (post.comment_count || 0) + 1;
    } catch (err) {
      console.error('Failed to add comment:', err);
    } finally {
      setAddingComment(false);
    }
  };

  const timeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    if (seconds < 60) return 'just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };



  return (
    <div style={styles.card}>
   
      <div style={styles.header}>
       <Link to={`/p/profile/${5}`} style={styles.logo}>
        <img
          src={profile?.profile_url || `https://ui-avatars.com/api/?name=${profile?.username}`}
          alt={profile?.username}
          style={styles.avatar}
        />
       </Link>
       
        <div>
          <p style={styles.username}>{post.username}</p>
          <p style={styles.timestamp}>{timeAgo(post.created_at)}</p>
        </div>
      </div>

      {post.content && <p style={styles.content}>{post.content}</p>}

      
      {post.image_url && (
        <img src={post.image_url} alt="Post" style={styles.postImage} />
      )}

      {/* Stats */}
      <div style={styles.stats}>
        <span>{post.like_count || 0} likes</span>
        <span>{post.comment_count || 0} comments</span>
      </div>

      {/* Action Buttons */}
      <div style={styles.actions}>
        <button
          onClick={handleLike}
          style={{
            ...styles.actionBtn,
            color: post.user_has_liked ? '#e53e3e' : '#666'
          }}
        >
          <Heart 
            size={20} 
            fill={post.user_has_liked ? 'currentColor' : 'none'} 
          />
          <span>Like</span>
        </button>
        <button onClick={loadComments} style={styles.actionBtn}>
          <MessageCircle size={20} />
          <span>Comment</span>
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div style={styles.commentsSection}>
          {loadingComments ? (
            <p style={styles.loadingText}>Loading comments...</p>
          ) : (
            <>
              <div style={styles.commentsList}>
                {comments.length === 0 ? (
                  <p style={styles.noComments}>No comments yet</p>
                ) :
                (  
                  comments.map((comment) => (
                    
                    <div key={comment.id} style={styles.comment}>
                      <img
                        src={comment.profile_url}

                        alt={comment.username}
                        style={styles.commentAvatar}
                      />
                      <div style={styles.commentContent}>
                        <p style={styles.commentUsername}>{comment.username}</p>
                        <p style={styles.commentText}>{comment.content}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <form onSubmit={handleAddComment} style={styles.commentForm}>
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write a comment..."
                  style={styles.commentInput}
                />
                <button
                  type="submit"
                  disabled={addingComment || !commentText.trim()}
                  style={styles.sendBtn}
                >
                  <Send size={18} />
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    marginBottom: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    overflow: 'hidden'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '16px 20px'
  },
  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%'
  },
  username: {
    fontWeight: '600',
    color: '#333',
    margin: 0,
    fontSize: '14px'
  },
  timestamp: {
    fontSize: '12px',
    color: '#999',
    margin: 0
  },
  content: {
    padding: '0 20px 16px',
    color: '#333',
    fontSize: '15px',
    lineHeight: '1.5',
    margin: 0
  },
  postImage: {
    width: '100%',
    maxHeight: '500px',
    objectFit: 'cover'
  },
  stats: {
    display: 'flex',
    gap: '16px',
    padding: '12px 20px',
    borderTop: '1px solid #eee',
    borderBottom: '1px solid #eee',
    fontSize: '14px',
    color: '#666'
  },
  actions: {
    display: 'flex',
    gap: '8px',
    padding: '8px 12px'
  },
  actionBtn: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '10px',
    border: 'none',
    background: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    color: '#666',
    transition: 'background-color 0.2s'
  },
  commentsSection: {
    borderTop: '1px solid #eee',
    padding: '16px 20px'
  },
  loadingText: {
    textAlign: 'center',
    color: '#999',
    fontSize: '14px'
  },
  commentsList: {
    maxHeight: '300px',
    overflowY: 'auto',
    marginBottom: '12px'
  },
  noComments: {
    textAlign: 'center',
    color: '#999',
    fontSize: '14px',
    padding: '20px 0'
  },
  comment: {
    display: 'flex',
    gap: '12px',
    marginBottom: '12px'
  },
  commentAvatar: {
    width: '32px',
    height: '32px',
    borderRadius: '50%'
  },
  commentContent: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: '12px',
    padding: '8px 12px'
  },
  commentUsername: {
    fontWeight: '600',
    fontSize: '13px',
    color: '#333',
    margin: '0 0 4px 0'
  },
  commentText: {
    fontSize: '14px',
    color: '#555',
    margin: 0
  },
  commentForm: {
    display: 'flex',
    gap: '8px'
  },
  commentInput: {
    flex: 1,
    padding: '10px 12px',
    border: '1px solid #ddd',
    borderRadius: '20px',
    fontSize: '14px'
  },
  sendBtn: {
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer'
  }
};

export default PostCard;