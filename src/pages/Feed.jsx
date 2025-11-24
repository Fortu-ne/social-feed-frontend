import { useState, useEffect } from 'react';
import { postAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import socket from '../services/socket'; // ✅ Import socket
import Navbar from '../components/Navbar';
import CreatePost from '../components/CreatePost';
import PostCard from '../components/PostCard';

function Feed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth(); 

  useEffect(() => {
    loadPosts();
    

    socket.connect();
    

    socket.on('post-liked', (data) => {
    
      
   
      if (data.userId === user?.id) return;
      
      setPosts(prevPosts =>
        prevPosts.map(post =>
          post.id === data.postId
            ? {
                ...post,
                like_count: data.likeCount
              }
            : post
        )
      );
    });
    

    socket.on('new-comment', (data) => {
   
      
      setPosts(prevPosts =>
        prevPosts.map(post =>
          post.id === data.postId
            ? {
                ...post,
                comment_count: (post.comment_count || 0) + 1
              }
            : post
        )
      );
    });
    
    return () => {
      socket.off('post-liked');
      socket.off('new-comment');
      socket.disconnect();
    };
  }, [user?.id]);

  const loadPosts = async () => {
    try {
      const data = await postAPI.getPosts();
      setPosts(data.data || data.posts || []);
    } catch (err) {
      console.error('Failed to load posts:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePostCreated = (newPost) => {
    setPosts([
      {
        ...newPost,
        like_count: 0,
        comment_count: 0,
        user_has_liked: false
      },
      ...posts
    ]);
  };

  const handleLike = async (postId) => {
    const postIndex = posts.findIndex(p => p.id === postId);
    if (postIndex === -1) return;

    const post = posts[postIndex];
    
    const newLiked = !post.user_has_liked;
    const newCount = post.like_count + (newLiked ? 1 : -1);
    
    const updatedPosts = [...posts];
    updatedPosts[postIndex] = {
      ...post,
      user_has_liked: newLiked,
      like_count: newCount
    };
    
    setPosts(updatedPosts);

    
    try {
      const data = await postAPI.likePost(postId);
      

      updatedPosts[postIndex] = {
        ...post,
        user_has_liked: data.data.liked,
        like_count: data.data.likeCount
      };
      setPosts([...updatedPosts]);
    } catch (err) {
      console.error('Failed to like post:', err);
      
      setPosts(posts);
    }
  };

  return (
    <div style={styles.container}>
      <Navbar />
      
      <div style={styles.content}>
        <CreatePost onPostCreated={handlePostCreated} />

        {loading ? (
          <div style={styles.loading}>
            <p>Loading posts...</p>
          </div>
        ) : posts.length === 0 ? (
          <div style={styles.empty}>
            <p>No posts yet. Be the first to post!</p>
          </div>
        ) : (
          posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onLike={handleLike}
            />
          ))
        )}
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
  empty: {
    textAlign: 'center',
    padding: '40px',
    color: '#999'
  }
};

export default Feed;