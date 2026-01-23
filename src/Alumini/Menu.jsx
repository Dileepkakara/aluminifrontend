import React from 'react';
import './Menu.css';
import { FaHome, FaUsers, FaNetworkWired, FaBriefcase, FaCalendarAlt, FaComments } from 'react-icons/fa';

const Menu = ({ isOpen, onClose }) => {
  return (
    <div className={`menu-sidebar ${isOpen ? 'open' : ''}`}>
      <button className="close-btn" onClick={onClose}>×</button>
      <div className="menu-header">
        <h3>Alumni Portal</h3>
      </div>
      <ul>
        <li><a href='/aldashboard'><FaHome className="menu-icon" />Home</a></li>
        <li><a href='/studentdirectory'><FaUsers className="menu-icon" />Student Directory</a></li>
        <li><a href='networkinghub'><FaNetworkWired className="menu-icon" />Networking Hub</a></li>
        <li><a href='portaljob'><FaBriefcase className="menu-icon" />Portal Job</a></li>
        <li><a href='reunion'><FaCalendarAlt className="menu-icon" />Reunion</a></li>
        <li><a href='feedback'><FaComments className="menu-icon" />Feedback</a></li>
      </ul>
    </div>
  );
};

export default Menu;
