import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUserCircle } from 'react-icons/fa';
import './Profil.css';

const Profil = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [formData, setFormData] = useState({
    fullName: 'John Doe',
    email: 'john@example.com',
    role: 'Software Engineer',
    company: 'Google'
  });
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("alumniUser");
    navigate('/aluminilogin');
  };

  const toggleEditForm = () => {
    setShowEditForm(!showEditForm);
    setShowMenu(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem('alumniProfile', JSON.stringify(formData));
    setShowEditForm(false);
    alert('Profile updated successfully!');
  };

  return (
    <div className="profile-container">
      <FaUserCircle size={28} onClick={() => setShowMenu(!showMenu)} className="profile-icon" />

      {showMenu && (
        <div className="profile-menu">
          <button onClick={toggleEditForm}>Edit Profile</button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}

      <div className={`profile-modal-overlay ${showEditForm ? 'show' : ''}`} onClick={() => setShowEditForm(false)}>
        <div className="profile-edit-form" onClick={(e) => e.stopPropagation()}>
          <span className="close-icon" onClick={() => setShowEditForm(false)}>×</span>
          <h3>Edit Profile</h3>
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} placeholder="Enter full name" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Enter email" />
            </div>
            <div className="form-group">
              <label>Role/Position</label>
              <input type="text" name="role" value={formData.role} onChange={handleInputChange} placeholder="Enter role" />
            </div>
            <div className="form-group">
              <label>Company</label>
              <input type="text" name="company" value={formData.company} onChange={handleInputChange} placeholder="Enter company" />
            </div>
            <div className="form-buttons">
              <button type="submit" className="btn-save">Save Changes</button>
              <button type="button" className="btn-cancel" onClick={() => setShowEditForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profil;
