import { useEffect, useState } from 'react';
import { usersAPI } from '../../services/apiService';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { toast } from 'react-toastify';

const AdminProfile = () => {
  const navigate = useNavigate();

  const adminId = JSON.parse(localStorage.getItem('user'))?.id;

  const [admin, setAdmin] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const { logout } = useContext(AuthContext)

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // fetch admin details
  const fetchAdmin = async () => {
    try {
      setLoading(true);
      const data = await usersAPI.getById(adminId);
      setAdmin(data);
      setFormData({
        name: data.name,
        email: data.email,
        password: ''
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!adminId) return;
    fetchAdmin();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adminId]);

  // handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // update profile
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...formData };
      if (!payload.password) delete payload.password; 

      await usersAPI.update(adminId, payload);
      toast.success('Profile updated successfully')
      fetchAdmin();
    } catch {
      toast.error('Failed to update profile', { autoClose: 1500 })
      setMessage('Failed to update profile');
    }
  };


  if (loading) return <p className="m-4">Loading...</p>;

  return (
    <div className="container mt-4" style={{ maxWidth: '600px' }}>
      <h3>Admin Profile</h3>

      {/* Profile Info */}
      <form className="card p-4 mt-3 shadow" onSubmit={handleSubmit}>
        <h5 className="mb-3">Profile Information</h5>

        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            className="form-control"
            name="name"
            autoComplete='name'
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            className="form-control"
            name="email"
            autoComplete='email'
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Role</label>
          <input
            className="form-control"
            value={admin?.role || 'admin'}
            disabled
          />
        </div>

        <div className="mb-3">
          <label className="form-label">New Password (optional)</label>
          <input
            className="form-control"
            name="password"
            autoComplete='password'
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="**********"
          />
        </div>

        {message && <p className="text-success">{message}</p>}

        <button className="btn btn-outline-dark w-100">Update Profile</button>
      </form>

      {/* Logout */}
      <div className="p-3 mt-3">
        <button className="btn btn-danger w-100" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default AdminProfile;