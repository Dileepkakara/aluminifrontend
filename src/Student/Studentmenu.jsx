import React, { useState } from 'react';
import { FaBars, FaUserCircle, FaHome, FaUsers, FaNetworkWired, FaBriefcase, FaCalendar, FaComments, FaHeadset, FaCog, FaSignOutAlt, FaBell } from 'react-icons/fa';
import './Studentmenu.css';
import { useNavigate } from 'react-router-dom';
import jayaramImg from '../assets/jayaram.jpg';
import sanjayImg from '../assets/sanjay.jpg';
import pavanImg from '../assets/pavan.jpg';
import rameshImg from '../assets/ramesh.jpg';
import giriImg from '../assets/giri.jpg';
import raviImg from '../assets/ravi.jpg';

const Studentmenu = () => {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const dummyAlumni = [
    { name: "jayaram", role: "CEO", company: "JC pvt lmt", photo: jayaramImg },
    { name: "sanjay", role: "Junior Developer", company: "Bhoran", photo: sanjayImg },
    { name: "Pavan", role: "Govt Job", company: "Chepurukatta", photo: pavanImg },
    { name: "Ramesh", role: "Manager", company: "JC pvt lmt", photo: rameshImg },
    { name: "giri", role: "Senior Developer", company: "Bhoran", photo: giriImg },
    { name: "Ravi", role: "Senior Engineer", company: "Auto Tech", photo: raviImg },
  ];

  const handleLogout = () => {
    navigate('/studentlogin'); 
  };

  const handleEditProfile = () => {
    setShowEditForm(true);
  };

  return (
    <div className="al-dashboard">
      {/* Sidebar */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo-icon">S</div>
          <div className="sidebar-logo-text">
            <h2>AlumniHub</h2>
            <p>Student Portal</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <li><a className="active" onClick={() => window.scrollTo(0, 0)}><FaHome /> Dashboard</a></li>
          <li><a onClick={() => navigate('/studentdirectory')}><FaUsers /> Alumni Directory</a></li>
          <li><a onClick={() => navigate('/snetworkinghub')}><FaNetworkWired /> Networking Hub</a></li>
          <li><a onClick={() => navigate('/sportaljob')}><FaBriefcase /> Job Portal</a></li>
          <li><a onClick={() => navigate('/sreunion')}><FaCalendar /> Reunions</a></li>
          <li><a onClick={() => navigate('/sfeedback')}><FaComments /> Feedback</a></li>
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
          <h1 className="nav-title">Student Dashboard</h1>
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
                S
              </div>
              {showProfileDropdown && (
                <div className="profile-menu">
                  <button onClick={() => { handleEditProfile(); setShowProfileDropdown(false); }}>Edit Profile</button>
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
                <div className="number">{dummyAlumni.length}</div>
                <p className="change">↑ 12% from last month</p>
              </div>
              <div className="stat-icon purple">👥</div>
            </div>
            <div className="stat-card">
              <div>
                <h3>Opportunities</h3>
                <div className="number">24</div>
                <p className="change">↑ 5% new</p>
              </div>
              <div className="stat-icon pink">💼</div>
            </div>
            <div className="stat-card">
              <div>
                <h3>Active Groups</h3>
                <div className="number">18</div>
                <p className="change">↑ 8% this week</p>
              </div>
              <div className="stat-icon blue">👥</div>
            </div>
            <div className="stat-card">
              <div>
                <h3>Messages</h3>
                <div className="number">12</div>
                <p className="change">↑ 3% new</p>
              </div>
              <div className="stat-icon green">💬</div>
            </div>
          </div>

          {/* Two Column Layout */}
          <div className="al-main-flex">
            {/* Featured Alumni */}
            <section className="welcome-box">
              <h2>Welcome to AlumniHub 👋</h2>
              <p>Connect with our thriving alumni network, explore career opportunities, and stay updated with exclusive events and reunions.</p>
              <p style={{ marginTop: '1rem', fontSize: '0.95rem', color: '#666' }}>
                <strong>Explore:</strong> Browse our alumni directory, discover mentorship opportunities, and expand your professional network.
              </p>
            </section>

            {/* Quick Stats / Activity */}
            <section style={{ background: 'white', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', border: '1px solid #f0f0f0' }}>
              <h2 style={{ margin: '0 0 1rem 0', fontSize: '1.15rem', fontWeight: '700' }}>Recent Alumni Activity</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem', padding: '1rem', borderBottom: '1px solid #f0f0f0', alignItems: 'flex-start' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#f3e8ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a855f7', flexShrink: 0 }}>📝</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: '0 0 0.25rem 0', fontWeight: '600', fontSize: '0.95rem' }}>jayaram posted an article</p>
                    <p style={{ margin: '0', fontSize: '0.8rem', color: '#9ca3af' }}>2 hours ago</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem', padding: '1rem', borderBottom: '1px solid #f0f0f0', alignItems: 'flex-start' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#fce7f3', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ec4899', flexShrink: 0 }}>💼</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: '0 0 0.25rem 0', fontWeight: '600', fontSize: '0.95rem' }}>New job opportunity posted</p>
                    <p style={{ margin: '0', fontSize: '0.8rem', color: '#9ca3af' }}>4 hours ago</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem', padding: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6', flexShrink: 0 }}>🎉</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: '0 0 0.25rem 0', fontWeight: '600', fontSize: '0.95rem' }}>Reunion event announced</p>
                    <p style={{ margin: '0', fontSize: '0.8rem', color: '#9ca3af' }}>1 day ago</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Alumni Directory */}
          <section style={{ marginTop: '2rem', background: 'white', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', border: '1px solid #f0f0f0' }}>
            <h2 style={{ margin: '0 0 1.5rem 0', fontSize: '1.15rem', fontWeight: '700' }}>Featured Alumni</h2>
            <div className="alumni-list">
              {dummyAlumni.map((alum, idx) => (
                <div className="alumni-card" key={idx}>
                  <img src={alum.photo} alt={alum.name} />
                  <div className="info">
                    <h3>{alum.name}</h3>
                    <p>{alum.role} at {alum.company}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* Edit Profile Modal */}
      <div className={`profile-modal-overlay ${showEditForm ? 'show' : ''}`} onClick={() => setShowEditForm(false)}>
        <div className="profile-edit-form" onClick={(e) => e.stopPropagation()}>
          <span className="close-icon" onClick={() => setShowEditForm(false)}>×</span>
          <h3>Edit Profile</h3>
          <form onSubmit={(e) => {
            e.preventDefault();
            alert('Profile updated successfully!');
            setShowEditForm(false);
          }}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="fullName" defaultValue="Student User" placeholder="Enter full name" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" defaultValue="" placeholder="Enter email" />
            </div>
            <div className="form-group">
              <label>Batch</label>
              <input type="text" name="batch" defaultValue="" placeholder="Enter batch year" />
            </div>
            <div className="form-group">
              <label>College</label>
              <input type="text" name="college" defaultValue="" placeholder="Enter college name" />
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

export default Studentmenu;
