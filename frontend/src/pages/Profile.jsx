import { useState, useContext, useEffect } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import '../css/form.css';

const Profile = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [profileImage, setProfileImage] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const imagePreview = profileImage || user?.profileImage || '';

  useEffect(() => {
    if (user) {
      setName(user.name);
      setProfileImage(user.profileImage || '');
    }
  }, [user]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const response = await api.put('/user/profile/update', { name, profileImage });
      updateUser(response.data.user);
      setMessage('Profile updated successfully');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h2>Your profile</h2>
        {imagePreview && (
          <div className="profile-avatar-preview">
            <img src={imagePreview} alt="Profile preview" className="profile-avatar-image" />
          </div>
        )}
        <form onSubmit={handleUpdate}>
          <label>Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
          <label>Profile Image URL</label>
          <input type="text" value={profileImage} onChange={(e) => setProfileImage(e.target.value)} />
          {message && <p className="success-text">{message}</p>}
          {error && <p className="error-text">{error}</p>}
          <button type="submit" className="button button-primary">
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
