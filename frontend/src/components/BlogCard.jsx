import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../css/blog.css';

const getImageForCategory = (category) => {
  const map = {
    Technology: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
    Science: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=900&q=80',
    Health: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=900&q=80',
    Lifestyle: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80',
    Entertainment: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=900&q=80',
    Business: 'https://images.unsplash.com/photo-1492648272180-61e45a8d1b5d?auto=format&fit=crop&w=900&q=80',
  };
  return map[category] || 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=900&q=80';
};

const BlogCard = ({ blog, currentUser, onDelete }) => {
  const { user } = useContext(AuthContext);
  const likes = blog.likes?.length || 0;
  const commentCount = blog.comments?.length || 0;

  const canEditOrDelete = currentUser && (currentUser.role === 'admin' || blog.author._id === currentUser.id);
  const imageUrl = getImageForCategory(blog.category);


  return (
    <div className="blog-card">
      <img src={imageUrl} alt={blog.category} className="blog-card-image" />
      <div className="blog-card-content">
        <span className="blog-card-tag">{blog.category}</span>
        <div className="blog-card-header">
          <h3>{blog.title}</h3>
        </div>
        <p>{blog.content.slice(0, 140)}...</p>
        <div className="blog-card-stats">
          <span className="stat-item">❤️ {likes}</span>
          <span className="comment-count">💬 {commentCount}</span>
        </div>
        <div className="blog-card-footer">
          <div>
            <strong>{blog.author.name}</strong>
            <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
          </div>
          <Link to={`/blog/${blog._id}`} className="see-more-link">
            Read More
          </Link>
        </div>
        {currentUser && canEditOrDelete && (
          <div className="blog-actions">
            <Link to={`/edit-blog/${blog._id}`} className="action-link">
              Edit
            </Link>
            <button className="action-button" onClick={() => onDelete(blog._id)}>
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogCard;
