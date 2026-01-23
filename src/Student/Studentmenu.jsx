import React, { useState, useEffect } from 'react';
import { FaBars, FaUserCircle, FaHome, FaUsers, FaNetworkWired, FaBriefcase, FaCalendar, FaComments, FaHeadset, FaCog, FaSignOutAlt, FaBell } from 'react-icons/fa';
import './Studentmenu.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import jayaramImg from '../assets/jayaram.jpg';
import sanjayImg from '../assets/sanjay.jpg';
import pavanImg from '../assets/pavan.jpg';
import rameshImg from '../assets/ramesh.jpg';
import giriImg from '../assets/giri.jpg';
import raviImg from '../assets/ravi.jpg';

const Studentmenu = () => {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const navigate = useNavigate();

  // Fetch jobs from backend
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/jobs`);
      setJobs(response.data);
    } catch (error) {
      console.log('No jobs available yet');
    }
  };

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
          <li><a className={activeSection === 'dashboard' ? 'active' : ''} onClick={() => setActiveSection('dashboard')}><FaHome /> Dashboard</a></li>
          <li><a className={activeSection === 'directory' ? 'active' : ''} onClick={() => setActiveSection('directory')}><FaUsers /> Alumni Directory</a></li>
          <li><a className={activeSection === 'networking' ? 'active' : ''} onClick={() => setActiveSection('networking')}><FaNetworkWired /> Networking Hub</a></li>
          <li><a className={activeSection === 'jobs' ? 'active' : ''} onClick={() => setActiveSection('jobs')}><FaBriefcase /> Job Portal</a></li>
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
          {/* Dashboard Section */}
          {activeSection === 'dashboard' && (
            <>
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
            </>
          )}

          {/* Directory Section */}
          {activeSection === 'directory' && (
            <section style={{ background: 'white', borderRadius: '12px', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', border: '1px solid #f0f0f0' }}>
              <h2 style={{ marginTop: '0', color: '#1f2937' }}>Alumni Directory</h2>
              <p style={{ color: '#666', marginBottom: '1.5rem' }}>Browse and connect with alumni from your batch and other years.</p>
              <div className="alumni-list">
                {dummyAlumni.map((alum, idx) => (
                  <div className="alumni-card" key={idx}>
                    <img src={alum.photo} alt={alum.name} style={{ width: '60px', height: '60px' }} />
                    <div style={{ flex: 1 }}>
                      <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1rem' }}>{alum.name}</h3>
                      <p style={{ margin: '0.25rem 0', fontSize: '0.85rem', color: '#666' }}>{alum.role}</p>
                      <p style={{ margin: '0', fontSize: '0.8rem', color: '#999' }}>{alum.company}</p>
                    </div>
                    <button style={{ padding: '0.5rem 1rem', background: '#a855f7', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Connect</button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Networking Section */}
          {activeSection === 'networking' && (
            <section style={{ background: 'white', borderRadius: '12px', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', border: '1px solid #f0f0f0' }}>
              <h2 style={{ marginTop: '0', color: '#1f2937' }}>Networking Hub</h2>
              <p style={{ color: '#666', marginBottom: '1.5rem' }}>Build meaningful connections and expand your professional network.</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
                {dummyAlumni.map((alum, idx) => (
                  <div key={idx} style={{ background: '#f9fafb', border: '1px solid #f0f0f0', borderRadius: '10px', padding: '1.5rem', textAlign: 'center' }}>
                    <div style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #a855f7 0%, #d946ef 100%)', borderRadius: '50%', margin: '0 auto 1rem', overflow: 'hidden' }}>
                      <img src={alum.photo} alt={alum.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem' }}>{alum.name}</h3>
                    <p style={{ margin: '0.25rem 0', fontSize: '0.85rem', color: '#666' }}>{alum.role}</p>
                    <button style={{ marginTop: '1rem', padding: '0.5rem 1rem', background: '#a855f7', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', width: '100%' }}>Send Message</button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Jobs Section */}
          {activeSection === 'jobs' && (
            <section style={{ background: 'white', borderRadius: '12px', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', border: '1px solid #f0f0f0' }}>
              <h2 style={{ marginTop: '0', color: '#1f2937' }}>Job Portal</h2>
              <p style={{ color: '#666', marginBottom: '1.5rem' }}>Explore exciting career opportunities posted by alumni.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {jobs && jobs.length > 0 ? (
                  jobs.map((job) => (
                    <div key={job._id || job.id} style={{ background: '#f9fafb', border: '1px solid #f0f0f0', borderRadius: '10px', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem' }}>{job.title}</h3>
                        <p style={{ margin: '0.25rem 0', fontSize: '0.85rem', color: '#666' }}>{job.company} - {job.jobType}</p>
                        <p style={{ margin: '0.25rem 0', fontSize: '0.8rem', color: '#999' }}>📍 {job.location} • {job.salary}</p>
                        <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.85rem', color: '#555', maxWidth: '80%' }}>{job.description.substring(0, 100)}...</p>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem', flexDirection: 'column' }}>
                        <button onClick={() => setSelectedJob(job)} style={{ padding: '0.5rem 1rem', background: '#a855f7', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>View Details</button>
                        <button style={{ padding: '0.5rem 1rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem' }}>Apply Now</button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p style={{ color: '#999', textAlign: 'center', padding: '2rem' }}>No job postings available yet</p>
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
                      <button style={{ flex: 1, padding: '0.75rem', background: '#a855f7', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}>Apply for this Job</button>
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
              <p style={{ color: '#666', marginBottom: '1.5rem' }}>Join upcoming reunions and network with your batch mates.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[2015, 2016, 2017].map((batch) => (
                  <div key={batch} style={{ background: '#f9fafb', border: '1px solid #f0f0f0', borderRadius: '10px', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem' }}>Batch {batch} Reunion</h3>
                      <p style={{ margin: '0.25rem 0', fontSize: '0.85rem', color: '#666' }}>📅 March 15, 2026</p>
                      <p style={{ margin: '0.25rem 0', fontSize: '0.8rem', color: '#999' }}>📍 Grand Hotel, City Center</p>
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
              <p style={{ color: '#666', marginBottom: '1.5rem' }}>Help us improve! Share your feedback and suggestions.</p>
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
              <p style={{ color: '#666', marginBottom: '1.5rem' }}>Find answers to your questions and get help from our support team.</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                {[
                  { title: 'Getting Started', desc: 'Learn how to set up your profile' },
                  { title: 'Account Help', desc: 'Manage your account settings' },
                  { title: 'Jobs & Opportunities', desc: 'Apply for jobs and internships' },
                  { title: 'Contact Support', desc: 'Reach out to our support team' }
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
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', marginTop: '0.5rem' }}>
                    <input type="checkbox" defaultChecked style={{ cursor: 'pointer' }} />
                    <span>Job Alerts</span>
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
