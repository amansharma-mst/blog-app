import { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import '../css/blog.css';

const BlogDetail = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [error, setError] = useState('');
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchBlog = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/blogs/${id}`);
      setBlog(response.data.blog);
      setLikes(response.data.blog.likes?.length || 0);
      setIsLiked(
        response.data.blog.likes?.some((like) => like?.toString() === user?.id) || false
      );
      setComments(response.data.blog.comments || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load blog');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlog();
  }, [id, user]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this blog?')) return;
    try {
      await api.delete(`/blogs/delete/${id}`);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete blog');
    }
  };

  const handleLike = async () => {
    if (!user) {
      alert('Please login to like blogs');
      return;
    }
    try {
      const response = await api.post(`/blogs/${id}/like`);
      setIsLiked(response.data.isLiked);
      setLikes(response.data.likes);
    } catch (error) {
      console.error('Error toggling like', error);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please login to comment');
      return;
    }
    if (!commentText.trim()) {
      alert('Comment cannot be empty');
      return;
    }
    try {
      await api.post(`/blogs/${id}/comment`, { content: commentText });
      setCommentText('');
      fetchBlog();
    } catch (err) {
      console.error('Error adding comment', err);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;
    try {
      await api.delete(`/blogs/${id}/comment/${commentId}`);
      fetchBlog();
    } catch (err) {
      console.error('Error deleting comment', err);
    }
  };

  if (error) {
    return (
      <div className="page-container">
        <p className="error-text">{error}</p>
      </div>
    );
  }

  if (!blog || loading) {
    return (
      <div className="page-container">
        <p>Loading blog...</p>
      </div>
    );
  }

  const canEditOrDelete = user && (user.role === 'admin' || blog.author._id === user.id);

  return (
    <div className="page-container">
      <div className="blog-detail-card">
        <div className="blog-card-header">
          <h2>{blog.title}</h2>
          <span className="blog-category">{blog.category}</span>
        </div>
        <div className="blog-detail-meta">
          <span>By {blog.author.name}</span>
          <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
        </div>
        <div className="blog-detail-content">{blog.content}</div>

        <div className="blog-stats-row">
          <button
            className={`like-button ${isLiked ? 'liked' : ''}`}
            onClick={handleLike}
            title={user ? 'Like this blog' : 'Login to like'}
          >
            ❤️ {likes}
          </button>
          <span className="comment-count">💬 {comments.length}</span>
        </div>

        <div className="blog-detail-actions">
          <Link to="/" className="action-link">
            Back to Home
          </Link>
          {canEditOrDelete && (
            <div className="blog-actions">
              <Link to={`/edit-blog/${blog._id}`} className="action-link">
                Edit
              </Link>
              <button className="action-button" onClick={handleDelete}>
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="comments-section">
        <h3>Comments ({comments.length})</h3>

        {user && (
          <form className="comment-form" onSubmit={handleAddComment}>
            <textarea
              placeholder="Add a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="comment-input"
            />
            <button type="submit" className="button button-primary">
              Post Comment
            </button>
          </form>
        )}

        {!user && (
          <p className="login-prompt">
            <Link to="/login">Login</Link> to add a comment
          </p>
        )}

        <div className="comments-list">
          {comments.length === 0 ? (
            <p className="no-comments">No comments yet. Be the first to comment!</p>
          ) : (
            comments.map((comment) => (
              <div key={comment._id} className="comment-item">
                <div className="comment-header">
                  <strong>{comment.author?.name || 'Unknown'}</strong>
                  <span className="comment-date">
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="comment-text">{comment.content}</p>
                {user && (user.role === 'admin' || comment.author._id === user.id) && (
                  <button
                    className="delete-comment-btn"
                    onClick={() => handleDeleteComment(comment._id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;
