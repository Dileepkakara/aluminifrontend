import React, { useState, useEffect } from 'react';
import { FaBars, FaUserCircle, FaHome, FaUsers, FaNetworkWired, FaBriefcase, FaCalendar, FaComments, FaHeadset, FaCog, FaSignOutAlt, FaBell } from 'react-icons/fa';
import './Aldashboard.css'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AlDashboard = () => {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({});
  const [studentRequests, setStudentRequests] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));

    if (userData?.typeOfUser !== 'alumni') {
      navigate('/aluminilogin');
    } else {
      setUser(userData);
      fetchStats(userData.id);
      fetchRequests(userData.id);
    }
  }, [navigate]);

  const fetchStats = async (id) => {
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
      const res = await axios.get(`${backendUrl}/api/alumni/stats/${id}`);
      setStats(res.data);
    } catch (err) {
      console.error("Stats fetch error:", err);
    }
  };

  const fetchRequests = async (id) => {
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
      const res = await axios.get(`${backendUrl}/api/alumni/requests/${id}`);
      setStudentRequests(res.data);
    } catch (err) {
      console.error("Requests fetch error:", err);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/aluminilogin');
  };

  return (
    <div className="al-dashboard">
      {/* Sidebar */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo-icon">A</div>
          <div className="sidebar-logo-text">
            <h2>AlumniHub</h2>
            <p>Admin Portal</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <li><a className="active" onClick={() => window.scrollTo(0, 0)}><FaHome /> Dashboard</a></li>
          <li><a onClick={() => navigate('/studentdirectory')}><FaUsers /> Directory</a></li>
          <li><a onClick={() => navigate('/networkinghub')}><FaNetworkWired /> Networking</a></li>
          <li><a onClick={() => navigate('/portaljob')}><FaBriefcase /> Jobs</a></li>
          <li><a onClick={() => navigate('/reunion')}><FaCalendar /> Reunions</a></li>
          <li><a onClick={() => navigate('/feedback')}><FaComments /> Feedback</a></li>
          <li><a onClick={() => navigate('/supportpage')}><FaHeadset /> Support</a></li>
          <li><a onClick={() => navigate('/settings')}><FaCog /> Settings</a></li>
        </nav>

        <div className="sidebar-footer">
          <button onClick={handleLogout}><FaSignOutAlt /> Logout</button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="dashboard-main">
        {/* Top Navbar */}
        <nav className="al-navbar">
          <h1 className="nav-title">Dashboard</h1>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div className="nav-icon">
              <FaBell />
            </div>
            <div className="profile-wrapper">
              <div 
                className="profile-avatar" 
                style={{ cursor: 'pointer', width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '700' }}
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              >
                {user?.fullName?.[0] || 'A'}
              </div>
              {showProfileDropdown && (
                <div className="profile-menu">
                  <button onClick={() => { setShowEditForm(true); setShowProfileDropdown(false); }}>Edit Profile</button>
                  <button onClick={handleLogout}>Logout</button>
                </div>
              )}
            </div>
          </div>
        </nav>

        {/* Content Area */}
        <main className="al-main">
          {/* Stats Cards */}
          <div className="alumni-network-card">
            <div className="stat-card">
              <div>
                <h3>Total Alumni</h3>
                <div className="number">{stats.totalAlumni || 0}</div>
                <p className="change">↑ 12% from last month</p>
              </div>
              <div className="stat-icon purple">👥</div>
            </div>
            <div className="stat-card">
              <div>
                <h3>Pending Requests</h3>
                <div className="number">{stats.pendingRequests || 0}</div>
                <p className="change">↑ 5% new</p>
              </div>
              <div className="stat-icon pink">📋</div>
            </div>
            <div className="stat-card">
              <div>
                <h3>Jobs Posted</h3>
                <div className="number">{stats.jobsPosted || 0}</div>
                <p className="change">↑ 8% this week</p>
              </div>
              <div className="stat-icon blue">💼</div>
            </div>
            <div className="stat-card">
              <div>
                <h3>Groups Created</h3>
                <div className="number">{stats.groupcreated || 0}</div>
                <p className="change">↑ 3% growth</p>
              </div>
              <div className="stat-icon green">🎯</div>
            </div>
          </div>

          {/* Two Column Layout */}
          <div className="al-main-flex">
            {/* Recent Alumni */}
            <section className="welcome-box">
              <h2>Welcome, {user?.fullName || 'Admin'} 👋</h2>
              <p><strong>Email:</strong> {user?.email}</p>
              <p><strong>Company:</strong> {user?.companyName}</p>
              <p><strong>Role:</strong> {user?.currentRole}</p>
              <p><strong>Batch:</strong> {user?.batch}</p>
              <p><strong>College:</strong> {user?.collegeName}</p>
            </section>

            {/* Recent Student Requests */}
            <section style={{ background: 'white', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', border: '1px solid #f0f0f0' }}>
              <h2 style={{ margin: '0 0 1rem 0', fontSize: '1.15rem', fontWeight: '700' }}>Recent Requests</h2>
              <div className="alumni-list">
                {studentRequests.length > 0 ? (
                  studentRequests.slice(0, 4).map((req, idx) => (
                    <div key={idx} className="alumni-card">
                      <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'linear-gradient(135deg, #a855f7 0%, #d946ef 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', flexShrink: 0 }}>
                        {req.studentId?.fullName?.[0] || 'S'}
                      </div>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '0.95rem' }}>{req.studentId?.fullName}</h3>
                        <p style={{ margin: '0', fontSize: '0.8rem', color: '#666' }}>{req.studentId?.batch}</p>
                      </div>
                      <span style={{ background: '#d1fae5', color: '#065f46', padding: '0.4rem 0.75rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '600' }}>Pending</span>
                    </div>
                  ))
                ) : (
                  <p>No student requests</p>
                )}
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* Edit Profile Modal */}
      <div className={`profile-modal-overlay ${showEditForm ? 'show' : ''}`} onClick={() => setShowEditForm(false)}>
        <div className="profile-edit-form" onClick={(e) => e.stopPropagation()}>
          <span className="close-icon" onClick={() => setShowEditForm(false)}>×</span>
          <h3>Edit Profile</h3>
          <form onSubmit={(e) => {
            e.preventDefault();
            localStorage.setItem('user', JSON.stringify({ ...user, ...(document.querySelector('.profile-edit-form [name="fullName"]') && { fullName: document.querySelector('.profile-edit-form [name="fullName"]').value }) }));
            setShowEditForm(false);
            alert('Profile updated successfully!');
          }}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="fullName" defaultValue={user?.fullName || ''} placeholder="Enter full name" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" defaultValue={user?.email || ''} placeholder="Enter email" />
            </div>
            <div className="form-group">
              <label>Company</label>
              <input type="text" name="company" defaultValue={user?.companyName || ''} placeholder="Enter company" />
            </div>
            <div className="form-group">
              <label>Role</label>
              <input type="text" name="role" defaultValue={user?.currentRole || ''} placeholder="Enter role" />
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

export default AlDashboard;
