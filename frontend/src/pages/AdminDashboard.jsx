import { useEffect, useState, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import '../css/admin.css';

const AdminDashboard = () => {
  const { user: currentUser } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState('');

  const loadUsers = async () => {
    try {
      const response = await api.get('/admin/users');
      setUsers(response.data.users);
    } catch (error) {
      console.error('Unable to load users', error);
    }
  };

  const handleBlock = async (userId) => {
    try {
      await api.put(`/admin/block-user/${userId}`);
      setMessage('User status updated');
      loadUsers();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Could not update user');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Delete this user account? This action cannot be undone.')) return;
    try {
      await api.delete(`/admin/delete-user/${userId}`);
      setMessage('User deleted successfully');
      loadUsers();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Could not delete user');
    }
  };

  const handleDeleteBlog = async (blogId) => {
    if (!window.confirm('Delete this blog permanently?')) return;
    try {
      await api.delete(`/admin/delete-blog/${blogId}`);
      setMessage('Blog deleted successfully');
      loadUsers();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Could not delete blog');
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="page-container">
      <div className="admin-header">
        <h2>Admin Dashboard</h2>
        <p>Manage users and keep the BlogHub community healthy.</p>
      </div>
      {message && <p className="success-text">{message}</p>}
      <div className="admin-grid">
        {users.map((user) => (
          <div key={user._id} className="admin-card">
            <div className="admin-profile-row">
              <div className="admin-avatar-wrap">
                {user.profileImage ? (
                  <img src={user.profileImage} alt={`${user.name} avatar`} className="admin-avatar" />
                ) : (
                  <div className="admin-avatar-placeholder">{user.name?.[0] || 'U'}</div>
                )}
              </div>
              <div>
                <h3>{user.name}</h3>
                <p>{user.email}</p>
              </div>
            </div>
            <p>Role: {user.role}</p>
            <p>Status: {user.isBlocked ? 'Blocked' : 'Active'}</p>
            <div className="admin-actions">
              <button
                className="button button-secondary"
                onClick={() => handleBlock(user._id)}
                disabled={currentUser?.id === user._id}
              >
                {currentUser?.id === user._id ? 'Cannot block self' : user.isBlocked ? 'Unblock' : 'Block'}
              </button>
              <button
                className="button button-danger"
                onClick={() => handleDeleteUser(user._id)}
                disabled={currentUser?.id === user._id}
              >
                {currentUser?.id === user._id ? 'Cannot delete self' : 'Delete'}
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="admin-note">
        <p>Use the admin tools to block users who violate rules and maintain content quality.</p>
      </div>
    </div>
  );
};

export default AdminDashboard;
