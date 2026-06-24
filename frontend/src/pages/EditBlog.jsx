import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import '../css/form.css';

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Technology');
  const [error, setError] = useState('');

  useEffect(() => {
    const loadBlog = async () => {
      try {
        const response = await api.get(`/blogs/${id}`);
        const blog = response.data.blog;
        setTitle(blog.title);
        setContent(blog.content);
        setCategory(blog.category);
      } catch (err) {
        setError('Unable to load blog data');
      }
    };

    loadBlog();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');

    if (!title || !content || !category) {
      setError('All fields are required.');
      return;
    }

    try {
      await api.put(`/blogs/update/${id}`, { title, content, category });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h2>Edit blog</h2>
        <form onSubmit={handleUpdate}>
          <label>Title</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>Technology</option>
            <option>Lifestyle</option>
            <option>Business</option>
            <option>Health</option>
          </select>
          <label>Content</label>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} rows="10" />
          {error && <p className="error-text">{error}</p>}
          <button type="submit" className="button button-primary">
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditBlog;
