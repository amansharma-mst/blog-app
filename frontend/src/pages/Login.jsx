import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import '../css/login.css';

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loginMode, setLoginMode] = useState('user');

  const handleLogin = async (mode) => {
    setError('');

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    try {
      const response = await api.post('/auth/login', { email, password });
      const userData = response.data.user;

      if (mode === 'admin' && userData.role !== 'admin') {
        setError('Admin login requires an admin account.');
        return;
      }

      login(userData);
      navigate(mode === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Login to BlogHub</h2>
        <div className="login-mode-group">
          <button
            type="button"
            className={loginMode === 'user' ? 'mode-button active' : 'mode-button'}
            onClick={() => setLoginMode('user')}
          >
            Login as User
          </button>
          <button
            type="button"
            className={loginMode === 'admin' ? 'mode-button active' : 'mode-button'}
            onClick={() => setLoginMode('admin')}
          >
            Login as Admin
          </button>
        </div>
        <form>
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <p className="error-text">{error}</p>}
          <button type="button" className="button button-primary" onClick={() => handleLogin(loginMode)}>
            Continue as {loginMode === 'admin' ? 'Admin' : 'User'}
          </button>
        </form>
        <p>
          Don't have an account? <Link to="/register">Register now</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
