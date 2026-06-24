import { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import BlogCard from '../components/BlogCard';
import { AuthContext } from '../context/AuthContext';
import '../css/dashboard.css';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const loadBlogs = async () => {
    try {
      setLoading(true);
      const response = await api.get('/blogs');
      setBlogs(response.data.blogs);
    } catch (error) {
      console.error('Unable to load blogs', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (blogId) => {
    if (!window.confirm('Delete this blog?')) return;
    try {
      await api.delete(`/blogs/delete/${blogId}`);
      setMessage('Blog deleted successfully');
      loadBlogs();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Could not delete blog');
    }
  };

  useEffect(() => {
    loadBlogs();
  }, []);

  return (
    <div className="page-container">
      <section className="dashboard-header">
        <div>
          <h2>Welcome back, {user?.name}</h2>
          <p>Manage your blogs, create new posts, and keep your profile updated.</p>
        </div>
        <Link to="/create-blog" className="button button-primary">
          Create Blog
        </Link>
      </section>

      {message && <p className="success-text">{message}</p>}

      <section className="grid-section">
        {loading ? (
          <p>Loading your blog collection...</p>
        ) : blogs.length === 0 ? (
          <p>No blogs found. Create your first story.</p>
        ) : (
          blogs.map((blog) => (
            <BlogCard key={blog._id} blog={blog} currentUser={user} onDelete={handleDelete} />
          ))
        )}
      </section>
    </div>
  );
};

export default Dashboard;
