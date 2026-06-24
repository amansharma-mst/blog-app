import { useEffect, useState, useContext } from 'react';
import api from '../services/api';
import BlogCard from '../components/BlogCard';
import { AuthContext } from '../context/AuthContext';

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useContext(AuthContext);

  const loadBlogs = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/blogs?search=${encodeURIComponent(search)}`);
      setBlogs(response.data.blogs);
    } catch (error) {
      console.error('Error loading blogs', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBlogs();
  }, [search]);

  return (
    <div className="page-container">
      <section className="hero-section">
        <div className="hero-copy">
          <span className="hero-badge">Discover fresh stories</span>
          <h1 className="hero-title">A creative place for inspiring blogs and modern stories.</h1>
          <p>
            Explore technology, science, health, lifestyle, entertainment, and business topics with rich
            editorial visuals and a vibrant reading experience.
          </p>
          <div className="hero-actions">
            {user ? (
              <a href="/dashboard" className="button button-primary">
                Go to Dashboard
              </a>
            ) : (
              <a href="/login" className="button button-primary">
                Login to Start
              </a>
            )}
            <a href="/register" className="button button-secondary">
              Create account
            </a>
          </div>
        </div>

        <div className="hero-carousel">
          <div className="hero-carousel-track">
            <div className="category-card tech">
              <h3>Technology</h3>
              <p>AI, startups, product launches, and developer insights.</p>
            </div>
            <div className="category-card science">
              <h3>Science</h3>
              <p>Research breakthroughs, space, and future discoveries.</p>
            </div>
            <div className="category-card health">
              <h3>Health</h3>
              <p>Wellness tips, mental care, and modern fitness stories.</p>
            </div>
            <div className="category-card life">
              <h3>Lifestyle</h3>
              <p>Design, travel, food, and everyday creativity.</p>
            </div>
            <div className="category-card entertainment">
              <h3>Entertainment</h3>
              <p>Culture, movies, music, and trending culture content.</p>
            </div>
            <div className="category-card business">
              <h3>Business</h3>
              <p>Market moves, leadership, and founder stories.</p>
            </div>
            <div className="category-card tech">
              <h3>Technology</h3>
              <p>AI, startups, product launches, and developer insights.</p>
            </div>
            <div className="category-card science">
              <h3>Science</h3>
              <p>Research breakthroughs, space, and future discoveries.</p>
            </div>
            <div className="category-card health">
              <h3>Health</h3>
              <p>Wellness tips, mental care, and modern fitness stories.</p>
            </div>
            <div className="category-card life">
              <h3>Lifestyle</h3>
              <p>Design, travel, food, and everyday creativity.</p>
            </div>
            <div className="category-card entertainment">
              <h3>Entertainment</h3>
              <p>Culture, movies, music, and trending culture content.</p>
            </div>
            <div className="category-card business">
              <h3>Business</h3>
              <p>Market moves, leadership, and founder stories.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="search-section">
        <div className="search-input-wrapper">
          <input
            type="text"
            className="search-input"
            placeholder="🔍 Search blogs by title, content, or category"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      <section className="blog-grid">
        {loading ? (
          <p>Loading blogs...</p>
        ) : blogs.length === 0 ? (
          <p>No blogs found yet.</p>
        ) : (
          blogs.map((blog) => (
            <BlogCard key={blog._id} blog={blog} currentUser={user} onDelete={() => {}} />
          ))
        )}
      </section>
    </div>
  );
};

export default Home;
