import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import '../css/form.css';

const CreateBlog = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Technology');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!title || !content || !category) {
      setError('Please fill all fields.');
      return;
    }

    try {
      await api.post('/blogs/create', { title, content, category });
      setSuccess('Blog created successfully');
      setTitle('');
      setContent('');
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create blog');
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h2>Create a new blog</h2>
        <form onSubmit={handleCreate}>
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
          {success && <p className="success-text">{success}</p>}
          <button type="submit" className="button button-primary">
            Publish Blog
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateBlog;
