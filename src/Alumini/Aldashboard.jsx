import React, { useState, useEffect } from 'react';
import { FaBars, FaUserCircle, FaHome, FaUsers, FaNetworkWired, FaBriefcase, FaCalendar, FaComments, FaHeadset, FaCog, FaSignOutAlt, FaBell } from 'react-icons/fa';
import './Aldashboard.css'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AlDashboard = () => {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({});
  const [studentRequests, setStudentRequests] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [showJobForm, setShowJobForm] = useState(false);
  const [jobForm, setJobForm] = useState({
    title: '',
    company: '',
    description: '',
    salary: '',
    location: '',
    jobType: 'Full Time'
  });
  const [selectedJob, setSelectedJob] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));

    if (userData?.typeOfUser !== 'alumni') {
      navigate('/aluminilogin');
    } else {
      setUser(userData);
      fetchStats(userData.id);
      fetchRequests(userData.id);
      fetchJobs();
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

  const fetchJobs = async () => {
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
      const res = await axios.get(`${backendUrl}/api/jobs`);
      setJobs(res.data);
    } catch (err) {
      console.error("Jobs fetch error:", err);
      setJobs([]);
    }
  };

  const handleJobFormChange = (e) => {
    const { name, value } = e.target;
    setJobForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePostJob = async (e) => {
    e.preventDefault();
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
      const jobData = {
        ...jobForm,
        postedBy: user?.id,
        postedByName: user?.fullName
      };
      const res = await axios.post(`${backendUrl}/api/jobs`, jobData);
      setJobs([...jobs, res.data]);
      setJobForm({
        title: '',
        company: '',
        description: '',
        salary: '',
        location: '',
        jobType: 'Full Time'
      });
      setShowJobForm(false);
      alert('Job posted successfully!');
      fetchJobs();
    } catch (err) {
      console.error("Error posting job:", err);
      alert('Error posting job');
    }
  };

  const handleDeleteJob = async (jobId) => {
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
      await axios.delete(`${backendUrl}/api/jobs/${jobId}`);
      setJobs(jobs.filter(job => job._id !== jobId));
      alert('Job deleted successfully!');
      fetchJobs();
    } catch (err) {
      console.error("Error deleting job:", err);
      alert('Error deleting job');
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
          <li><a className={activeSection === 'dashboard' ? 'active' : ''} onClick={() => setActiveSection('dashboard')}><FaHome /> Dashboard</a></li>
          <li><a className={activeSection === 'directory' ? 'active' : ''} onClick={() => setActiveSection('directory')}><FaUsers /> Directory</a></li>
          <li><a className={activeSection === 'networking' ? 'active' : ''} onClick={() => setActiveSection('networking')}><FaNetworkWired /> Networking</a></li>
          <li><a className={activeSection === 'jobs' ? 'active' : ''} onClick={() => setActiveSection('jobs')}><FaBriefcase /> Jobs</a></li>
          <li><a className={activeSection === 'reunions' ? 'active' : ''} onClick={() => setActiveSection('reunions')}><FaCalendar /> Reunions</a></li>
          <li><a className={activeSection === 'feedback' ? 'active' : ''} onClick={() => setActiveSection('feedback')}><FaComments /> Feedback</a></li>
          <li><a className={activeSection === 'support' ? 'active' : ''} onClick={() => setActiveSection('support')}><FaHeadset /> Support</a></li>
          <li><a className={activeSection === 'settings' ? 'active' : ''} onClick={() => setActiveSection('settings')}><FaCog /> Settings</a></li>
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
          {/* Dashboard Section */}
          {activeSection === 'dashboard' && (
            <>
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
            </>
          )}

          {/* Directory Section */}
          {activeSection === 'directory' && (
            <section style={{ background: 'white', borderRadius: '12px', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', border: '1px solid #f0f0f0' }}>
              <h2 style={{ marginTop: '0', color: '#1f2937' }}>Alumni Directory</h2>
              <p style={{ color: '#666', marginBottom: '1.5rem' }}>Browse and search through all registered alumni members.</p>
              <div className="alumni-list">
                {studentRequests.length > 0 ? (
                  studentRequests.map((req, idx) => (
                    <div key={idx} className="alumni-card">
                      <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'linear-gradient(135deg, #a855f7 0%, #d946ef 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', flexShrink: 0, fontSize: '1.2rem' }}>
                        {req.studentId?.fullName?.[0] || 'A'}
                      </div>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1rem' }}>{req.studentId?.fullName}</h3>
                        <p style={{ margin: '0.25rem 0', fontSize: '0.85rem', color: '#666' }}>{req.studentId?.batch}</p>
                        <p style={{ margin: '0', fontSize: '0.8rem', color: '#999' }}>{req.studentId?.email}</p>
                      </div>
                      <button style={{ padding: '0.5rem 1rem', background: '#a855f7', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>View Profile</button>
                    </div>
                  ))
                ) : (
                  <p>No alumni found</p>
                )}
              </div>
            </section>
          )}

          {/* Networking Section */}
          {activeSection === 'networking' && (
            <section style={{ background: 'white', borderRadius: '12px', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', border: '1px solid #f0f0f0' }}>
              <h2 style={{ marginTop: '0', color: '#1f2937' }}>Networking Hub</h2>
              <p style={{ color: '#666', marginBottom: '1.5rem' }}>Connect with alumni and expand your professional network.</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
                {[1, 2, 3, 4, 5, 6].map((idx) => (
                  <div key={idx} style={{ background: '#f9fafb', border: '1px solid #f0f0f0', borderRadius: '10px', padding: '1.5rem', textAlign: 'center' }}>
                    <div style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #a855f7 0%, #d946ef 100%)', borderRadius: '50%', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2rem', fontWeight: 'bold' }}>A</div>
                    <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem' }}>Network Member {idx}</h3>
                    <p style={{ margin: '0.25rem 0', fontSize: '0.85rem', color: '#666' }}>Professional</p>
                    <button style={{ marginTop: '1rem', padding: '0.5rem 1rem', background: '#a855f7', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', width: '100%' }}>Connect</button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Jobs Section */}
          {activeSection === 'jobs' && (
            <section style={{ background: 'white', borderRadius: '12px', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', border: '1px solid #f0f0f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div>
                  <h2 style={{ marginTop: '0', marginBottom: '0.5rem', color: '#1f2937' }}>Job Portal</h2>
                  <p style={{ color: '#666', margin: '0' }}>Post job opportunities for students and alumni.</p>
                </div>
                <button onClick={() => setShowJobForm(!showJobForm)} style={{ padding: '0.75rem 1.5rem', background: '#a855f7', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.95rem', fontWeight: '600' }}>
                  {showJobForm ? 'Cancel' : '+ Post Job'}
                </button>
              </div>

              {showJobForm && (
                <form onSubmit={handlePostJob} style={{ background: '#f9fafb', border: '1px solid #f0f0f0', borderRadius: '10px', padding: '1.5rem', marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>Job Title</label>
                    <input type="text" name="title" value={jobForm.title} onChange={handleJobFormChange} placeholder="e.g., Senior Developer" required style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', fontSize: '0.95rem' }} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>Company</label>
                      <input type="text" name="company" value={jobForm.company} onChange={handleJobFormChange} placeholder="Company name" required style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', fontSize: '0.95rem' }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>Job Type</label>
                      <select name="jobType" value={jobForm.jobType} onChange={handleJobFormChange} style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', fontSize: '0.95rem' }}>
                        <option>Full Time</option>
                        <option>Part Time</option>
                        <option>Contract</option>
                        <option>Internship</option>
                      </select>
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>Location</label>
                      <input type="text" name="location" value={jobForm.location} onChange={handleJobFormChange} placeholder="Job location" required style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', fontSize: '0.95rem' }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>Salary Range</label>
                      <input type="text" name="salary" value={jobForm.salary} onChange={handleJobFormChange} placeholder="e.g., 8-12 LPA" required style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', fontSize: '0.95rem' }} />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>Job Description</label>
                    <textarea name="description" value={jobForm.description} onChange={handleJobFormChange} placeholder="Enter job description..." required rows="5" style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', fontSize: '0.95rem', fontFamily: 'inherit' }}></textarea>
                  </div>
                  <button type="submit" style={{ padding: '0.75rem', background: '#a855f7', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.95rem', fontWeight: '600' }}>Post Job</button>
                </form>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {jobs && jobs.length > 0 ? (
                  jobs.map((job) => (
                    <div key={job._id || job.id} style={{ background: '#f9fafb', border: '1px solid #f0f0f0', borderRadius: '10px', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem' }}>{job.title}</h3>
                        <p style={{ margin: '0.25rem 0', fontSize: '0.85rem', color: '#666' }}>{job.company} - {job.jobType}</p>
                        <p style={{ margin: '0.25rem 0', fontSize: '0.8rem', color: '#999' }}>📍 {job.location} • {job.salary}</p>
                        <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.85rem', color: '#555', maxWidth: '80%' }}>{job.description}</p>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button onClick={() => setSelectedJob(job)} style={{ padding: '0.5rem 1rem', background: '#a855f7', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem' }}>View</button>
                        <button onClick={() => handleDeleteJob(job._id || job.id)} style={{ padding: '0.5rem 1rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem' }}>Delete</button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p style={{ color: '#999', textAlign: 'center', padding: '2rem' }}>No jobs posted yet</p>
                )}
              </div>

              {/* Job Details Modal */}
              {selectedJob && (
                <div style={{ position: 'fixed', top: '0', left: '0', right: '0', bottom: '0', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: '1000' }} onClick={() => setSelectedJob(null)}>
                  <div style={{ background: 'white', borderRadius: '12px', padding: '2rem', maxWidth: '500px', width: '90%', maxHeight: '80vh', overflowY: 'auto' }} onClick={(e) => e.stopPropagation()}>
                    <h2 style={{ marginTop: '0' }}>{selectedJob.title}</h2>
                    <p style={{ color: '#666', fontSize: '1.05rem', fontWeight: '600' }}>{selectedJob.company}</p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', margin: '1rem 0', padding: '1rem', background: '#f9fafb', borderRadius: '8px' }}>
                      <div>
                        <p style={{ fontSize: '0.85rem', color: '#999', margin: '0 0 0.25rem 0' }}>Job Type</p>
                        <p style={{ margin: '0', fontWeight: '600' }}>{selectedJob.jobType}</p>
                      </div>
                      <div>
                        <p style={{ fontSize: '0.85rem', color: '#999', margin: '0 0 0.25rem 0' }}>Location</p>
                        <p style={{ margin: '0', fontWeight: '600' }}>{selectedJob.location}</p>
                      </div>
                      <div>
                        <p style={{ fontSize: '0.85rem', color: '#999', margin: '0 0 0.25rem 0' }}>Salary</p>
                        <p style={{ margin: '0', fontWeight: '600' }}>{selectedJob.salary}</p>
                      </div>
                      <div>
                        <p style={{ fontSize: '0.85rem', color: '#999', margin: '0 0 0.25rem 0' }}>Posted By</p>
                        <p style={{ margin: '0', fontWeight: '600' }}>{selectedJob.postedByName || 'Alumni'}</p>
                      </div>
                    </div>
                    <div>
                      <h3 style={{ marginBottom: '0.5rem' }}>Job Description</h3>
                      <p style={{ color: '#555', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>{selectedJob.description}</p>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                      <button onClick={() => setSelectedJob(null)} style={{ flex: 1, padding: '0.75rem', background: '#e5e7eb', color: '#333', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}>Close</button>
                      <button onClick={() => { handleDeleteJob(selectedJob._id); setSelectedJob(null); }} style={{ flex: 1, padding: '0.75rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}>Delete Job</button>
                    </div>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Reunions Section */}
          {activeSection === 'reunions' && (
            <section style={{ background: 'white', borderRadius: '12px', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', border: '1px solid #f0f0f0' }}>
              <h2 style={{ marginTop: '0', color: '#1f2937' }}>Reunions & Events</h2>
              <p style={{ color: '#666', marginBottom: '1.5rem' }}>Stay updated with upcoming alumni reunions and events.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[1, 2, 3].map((idx) => (
                  <div key={idx} style={{ background: '#f9fafb', border: '1px solid #f0f0f0', borderRadius: '10px', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem' }}>Batch 2015 Reunion</h3>
                      <p style={{ margin: '0.25rem 0', fontSize: '0.85rem', color: '#666' }}>📅 March 15, 2026</p>
                      <p style={{ margin: '0.25rem 0', fontSize: '0.8rem', color: '#999' }}>Grand Hotel, City Center</p>
                    </div>
                    <button style={{ padding: '0.5rem 1rem', background: '#a855f7', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Register</button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Feedback Section */}
          {activeSection === 'feedback' && (
            <section style={{ background: 'white', borderRadius: '12px', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', border: '1px solid #f0f0f0' }}>
              <h2 style={{ marginTop: '0', color: '#1f2937' }}>Feedback & Suggestions</h2>
              <p style={{ color: '#666', marginBottom: '1.5rem' }}>Share your feedback to help us improve the platform.</p>
              <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>Subject</label>
                  <input type="text" placeholder="Enter subject" style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', fontSize: '0.95rem' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#333' }}>Message</label>
                  <textarea placeholder="Enter your feedback" rows="5" style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', fontSize: '0.95rem', fontFamily: 'inherit' }}></textarea>
                </div>
                <button type="submit" style={{ padding: '0.75rem', background: '#a855f7', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.95rem', fontWeight: '600' }}>Submit Feedback</button>
              </form>
            </section>
          )}

          {/* Support Section */}
          {activeSection === 'support' && (
            <section style={{ background: 'white', borderRadius: '12px', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', border: '1px solid #f0f0f0' }}>
              <h2 style={{ marginTop: '0', color: '#1f2937' }}>Support Center</h2>
              <p style={{ color: '#666', marginBottom: '1.5rem' }}>Get help and answers to common questions.</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                {[
                  { title: 'Getting Started', desc: 'Learn how to set up your profile' },
                  { title: 'Account Help', desc: 'Manage your account settings' },
                  { title: 'Profile Updates', desc: 'Update your professional information' },
                  { title: 'Contact Us', desc: 'Reach out to our support team' }
                ].map((item, idx) => (
                  <div key={idx} style={{ background: '#f9fafb', border: '1px solid #f0f0f0', borderRadius: '10px', padding: '1.5rem', cursor: 'pointer', transition: 'all 0.3s' }}>
                    <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem', color: '#1f2937' }}>{item.title}</h3>
                    <p style={{ margin: '0', fontSize: '0.85rem', color: '#666' }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Settings Section */}
          {activeSection === 'settings' && (
            <section style={{ background: 'white', borderRadius: '12px', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', border: '1px solid #f0f0f0' }}>
              <h2 style={{ marginTop: '0', color: '#1f2937' }}>Settings</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ borderBottom: '1px solid #f0f0f0', paddingBottom: '1rem' }}>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '0.95rem', color: '#1f2937' }}>Notifications</h3>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input type="checkbox" defaultChecked style={{ cursor: 'pointer' }} />
                    <span>Email Notifications</span>
                  </label>
                </div>
                <div style={{ borderBottom: '1px solid #f0f0f0', paddingBottom: '1rem' }}>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '0.95rem', color: '#1f2937' }}>Privacy</h3>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input type="checkbox" defaultChecked style={{ cursor: 'pointer' }} />
                    <span>Public Profile</span>
                  </label>
                </div>
                <div>
                  <button style={{ padding: '0.75rem 1.5rem', background: '#a855f7', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.95rem', fontWeight: '600' }}>Save Changes</button>
                </div>
              </div>
            </section>
          )}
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
