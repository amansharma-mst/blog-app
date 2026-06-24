import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import '../css/login.css';

const CreateAdmin = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [adminKey, setAdminKey] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleCreateAdmin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !email || !password || !adminKey) {
      setError('Please fill in all fields.');
      return;
    }

    try {
      const response = await api.post('/auth/create-admin', {
        name,
        email,
        password,
        adminKey,
      });
      login(response.data.user);
      setSuccess('Admin account created successfully. Redirecting...');
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create admin account');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Create Admin Account</h2>
        <p className="note-text">Use the backend admin key from your `.env` file to create the first admin.</p>
        <form onSubmit={handleCreateAdmin}>
          <label>Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <label>Admin Secret Key</label>
          <input type="text" value={adminKey} onChange={(e) => setAdminKey(e.target.value)} />
          {error && <p className="error-text">{error}</p>}
          {success && <p className="success-text">{success}</p>}
          <button type="submit" className="button button-primary">
            Create Admin
          </button>
        </form>
        <p>
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default CreateAdmin;
