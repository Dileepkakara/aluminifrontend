import React, { useState } from 'react';
import { FaHome, FaUsers, FaNetworkWired, FaBriefcase, FaCalendarAlt, FaComments, FaCog, FaSignOutAlt, FaBell } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Profil from '../Alumini/Profil';
import './Studentmenu.css';

const Studentmenu = () => {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/studentlogin');
  };

  const menuItems = [
    { id: 'dashboard', icon: <FaHome />, label: 'Dashboard', href: '#' },
    { id: 'directory', icon: <FaUsers />, label: 'Alumni Directory', href: '#' },
    { id: 'networking', icon: <FaNetworkWired />, label: 'Networking Hub', href: '#' },
    { id: 'jobs', icon: <FaBriefcase />, label: 'Job Portal', href: '#' },
    { id: 'reunion', icon: <FaCalendarAlt />, label: 'Reunions', href: '#' },
    { id: 'feedback', icon: <FaComments />, label: 'Feedback', href: '#' },
    { id: 'settings', icon: <FaCog />, label: 'Settings', href: '#' },
  ];

  const stats = [
    { title: 'Total Connections', number: '342', change: '+18%', icon: '👥', iconClass: 'purple' },
    { title: 'Profile Views', number: '1,248', change: '+24%', icon: '👁️', iconClass: 'pink' },
    { title: 'Job Opportunities', number: '28', change: '+12%', icon: '💼', iconClass: 'blue' },
    { title: 'Network Messages', number: '156', change: '+32%', icon: '💬', iconClass: 'green' },
  ];

  const recommendedAlumni = [
    { name: 'John Doe', role: 'Senior Developer', company: 'Google', batch: '2018' },
    { name: 'Sarah Smith', role: 'Product Manager', company: 'Facebook', batch: '2017' },
    { name: 'Mike Johnson', role: 'UX Designer', company: 'Apple', batch: '2019' },
    { name: 'Emily Brown', role: 'Data Analyst', company: 'Amazon', batch: '2018' },
  ];

  const opportunities = [
    { title: 'Software Engineer', company: 'Google', location: 'San Francisco', salary: '$120-150K' },
    { title: 'Product Manager', company: 'Microsoft', location: 'Seattle', salary: '$130-160K' },
    { title: 'Data Scientist', company: 'Amazon', location: 'New York', salary: '$110-140K' },
    { title: 'UX Designer', company: 'Apple', location: 'Cupertino', salary: '$100-130K' },
  ];

  return (
    <div className="al-dashboard">
      {/* SIDEBAR */}
      <div className="dashboard-sidebar">
        <div className="sidebar-logo">
          <span>🎓</span>
          <div>
            <div>StudentHub</div>
            <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>Portal</div>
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
            {/* RECOMMENDED ALUMNI */}
            <div className="section">
              <h2>Recommended Alumni</h2>
              {recommendedAlumni.map((alumni, idx) => (
                <div key={idx} className="alumni-item">
                  <div className="alumni-avatar">
                    {alumni.name.split(' ')[0][0]}
                  </div>
                  <div className="alumni-info">
                    <p className="alumni-name">{alumni.name}</p>
                    <p className="alumni-role">{alumni.role} at {alumni.company}</p>
                    <p className="alumni-batch">Batch {alumni.batch}</p>
                  </div>
                  <span className="alumni-status" style={{background: '#dbeafe', color: '#1e40af'}}>Connect</span>
                </div>
              ))}
            </div>

            {/* JOB OPPORTUNITIES */}
            <div className="section">
              <h2>Job Opportunities</h2>
              {opportunities.map((job, idx) => (
                <div key={idx} className="activity-item">
                  <div className="activity-icon">💼</div>
                  <div className="activity-content">
                    <p className="activity-title">{job.title}</p>
                    <p className="activity-desc">{job.company} • {job.location}</p>
                    <p className="activity-time">{job.salary}</p>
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

export default Studentmenu;
