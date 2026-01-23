import React, { useState } from 'react';
import { FaHome, FaUsers, FaNetworkWired, FaBriefcase, FaCalendarAlt, FaComments, FaHeadset, FaCog, FaSignOutAlt, FaBell } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Profil from './Profil';
import './Aldashboard.css';

const AlDashboard = () => {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/aluminilogin');
  };

  const menuItems = [
    { id: 'dashboard', icon: <FaHome />, label: 'Dashboard', href: '#' },
    { id: 'directory', icon: <FaUsers />, label: 'Alumni Directory', href: '#' },
    { id: 'networking', icon: <FaNetworkWired />, label: 'Networking Hub', href: '#' },
    { id: 'jobs', icon: <FaBriefcase />, label: 'Job Portal', href: '#' },
    { id: 'reunion', icon: <FaCalendarAlt />, label: 'Reunions', href: '#' },
    { id: 'feedback', icon: <FaComments />, label: 'Feedback', href: '#' },
    { id: 'support', icon: <FaHeadset />, label: 'Support', href: '#' },
    { id: 'settings', icon: <FaCog />, label: 'Settings', href: '#' },
  ];

  const stats = [
    { title: 'Total Alumni', number: '1,245', change: '+12%', icon: '👥', iconClass: 'purple' },
    { title: 'Active Members', number: '892', change: '+8%', icon: '✓', iconClass: 'pink' },
    { title: 'Job Postings', number: '47', change: '+5%', icon: '💼', iconClass: 'blue' },
    { title: 'Reunions', number: '12', change: '+2', icon: '🎉', iconClass: 'green' },
  ];

  const recentAlumni = [
    { name: 'John Doe', role: 'Software Engineer', status: 'Active' },
    { name: 'Sarah Smith', role: 'Product Manager', status: 'Active' },
    { name: 'Mike Johnson', role: 'Data Scientist', status: 'Active' },
    { name: 'Emily Brown', role: 'Designer', status: 'Active' },
  ];

  const activities = [
    { title: 'New alumni joined', desc: 'Alex Wilson', time: 'Recently' },
    { title: 'Job posted', desc: 'Senior Developer at Google', time: 'Recently' },
    { title: 'Network created', desc: 'Tech Leaders 2024', time: 'Today' },
    { title: 'Event scheduled', desc: 'Annual Reunion 2024', time: 'Today' },
  ];

  return (
    <div className="al-dashboard">
      {/* SIDEBAR */}
      <div className="dashboard-sidebar">
        <div className="sidebar-logo">
          <span>💼</span>
          <div>
            <div>AlumniHub</div>
            <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>Admin</div>
          </div>
        </div>

        <ul className="sidebar-nav">
          {menuItems.map(item => (
            <li key={item.id}>
              <a 
                href={item.href}
                className={activeMenu === item.id ? 'active' : ''}
                onClick={() => setActiveMenu(item.id)}
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="sidebar-footer">
          <button onClick={handleLogout}>
            <FaSignOutAlt style={{ marginRight: '0.5rem' }} />
            Logout
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="dashboard-main">
        {/* NAVBAR */}
        <div className="dashboard-navbar">
          <div className="navbar-left">
            <h1>Dashboard</h1>
          </div>
          <div className="navbar-right">
            <div className="navbar-bell">
              <FaBell />
            </div>
            <Profil />
          </div>
        </div>

        {/* CONTENT */}
        <div className="dashboard-content">
          {/* STATS */}
          <div className="stats-grid">
            {stats.map((stat, idx) => (
              <div key={idx} className="stat-card">
                <div className="stat-content">
                  <h3>{stat.title}</h3>
                  <p className="number">{stat.number}</p>
                  <p className="change">📈 {stat.change}</p>
                </div>
                <div className={`stat-icon ${stat.iconClass}`}>
                  {stat.icon}
                </div>
              </div>
            ))}
          </div>

          {/* SECTIONS */}
          <div className="dashboard-sections">
            {/* RECENT ALUMNI */}
            <div className="section">
              <h2>Recent Alumni</h2>
              {recentAlumni.map((alumni, idx) => (
                <div key={idx} className="alumni-item">
                  <div className="alumni-avatar">
                    {alumni.name.split(' ')[0][0]}
                  </div>
                  <div className="alumni-info">
                    <p className="alumni-name">{alumni.name}</p>
                    <p className="alumni-role">{alumni.role}</p>
                  </div>
                  <span className="alumni-status">{alumni.status}</span>
                </div>
              ))}
            </div>

            {/* ACTIVITY */}
            <div className="section">
              <h2>Platform Activity</h2>
              {activities.map((activity, idx) => (
                <div key={idx} className="activity-item">
                  <div className="activity-icon">✓</div>
                  <div className="activity-content">
                    <p className="activity-title">{activity.title}</p>
                    <p className="activity-desc">{activity.desc}</p>
                    <p className="activity-time">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlDashboard;

  return (
    <div className="al-dashboard">
      

      {/* Top Navbar */}
      <TopNavbar></TopNavbar>

      {/* Dashboard Content */}
      <main className="al-main">
        <div className="al-main-flex">
          {/* Left Section: Welcome + Profile */}
          <div className="welcome-box">
            {user && (
              <>
                <h2>Welcome, {user.fullName} 👋</h2>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Company:</strong> {user.companyName}</p>
                <p><strong>Role:</strong> {user.currentRole}</p>
                <p><strong>Batch:</strong> {user.batch}</p>
                <p><strong>College:</strong> {user.collegeName}</p>
              </>
            )}
          </div>

          {/* Right Section: Network Card */}
          <div className="alumni-network-card">
            <h3>Alumni Network</h3>
            <p><strong>Followers:</strong> {stats.followers || 0}</p>
            <p><strong>Pending Requests:</strong> {stats.pendingRequests || 0}</p>
            <p><strong>Jobs Posted:</strong> {stats.jobsPosted || 0}</p>
            <p><strong>Groups Joined:</strong> {stats.groupcreated || 0}</p> {/* We'll do this later */}
          </div>
        </div>

        {/* Student Requests */}
        <h2 style={{ marginTop: '2rem' }}>Student Requests</h2>
        <div className="alumni-grid">
          {studentRequests.length > 0 ? (
            studentRequests.map((req, idx) => (
              <div key={idx} className="student-card">
                <h3>{req.studentId.fullName}</h3>
                <p><strong>Email:</strong> {req.studentId.email}</p>
                <p><strong>Batch:</strong> {req.studentId.batch}</p>
                <button>View Profile</button>
                <button>Accept</button>
              </div>
            ))
          ) : (
            <p>No student requests at the moment.</p>
          )}
        </div>
      </main>
    </div>
  );
};

export default AlDashboard;
