import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import NotificationBell from './NotificationBell';

function Navbar({ userRole = 'applicant' }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [currentUserRole, setCurrentUserRole] = useState(userRole);

  useEffect(() => {
    const getUserData = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session) {
        const metadata = session.user?.user_metadata || {};
        let displayName = '';
        if (metadata.first_name && metadata.surname) {
          displayName = `${metadata.first_name} ${metadata.surname}`;
        } else if (metadata.full_name) {
          displayName = metadata.full_name;
        } else {
          displayName = session.user?.email?.split('@')[0] || 'User';
        }
        
        const email = session.user?.email || '';
        const role = metadata.role || 'applicant';
        
        setUserName(displayName);
        setUserEmail(email);
        setCurrentUserRole(role);
      }
    };
    
    getUserData();
    
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        const metadata = session.user?.user_metadata || {};
        let displayName = '';
        if (metadata.first_name && metadata.surname) {
          displayName = `${metadata.first_name} ${metadata.surname}`;
        } else if (metadata.full_name) {
          displayName = metadata.full_name;
        } else {
          displayName = session.user?.email?.split('@')[0] || 'User';
        }
        
        const email = session.user?.email || '';
        const role = metadata.role || 'applicant';
        
        setUserName(displayName);
        setUserEmail(email);
        setCurrentUserRole(role);
      } else {
        setUserName('');
        setUserEmail('');
        setCurrentUserRole('applicant');
      }
    });
    
    return () => subscription.unsubscribe();
  }, []);

  const menuItems = {
    hr: [
      { name: 'Dashboard', path: '/hr/dashboard', icon: '📊' },
      { name: 'Job Postings', path: '/hr/jobs', icon: '📌' },
      { name: 'Applications', path: '/hr/candidates', icon: '👥' },
      { name: 'Reports', path: '/hr/reports', icon: '📈' }
    ],
    applicant: [
      { name: 'Dashboard', path: '/applicant/dashboard', icon: '🏠' },
      { name: 'Browse Jobs', path: '/applicant/jobs', icon: '🔍' },
      { name: 'My Applications', path: '/applicant/applications', icon: '📝' }
    ]
  };

  const currentMenu = menuItems[currentUserRole] || menuItems.applicant;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (error) {
      console.warn('Logout API failed:', error);
    }
    
    localStorage.clear(); 
    sessionStorage.clear();
    window.location.replace('/login');
  };

  const styles = `
    .navbar {
      background: white;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
    }

    .navbar-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 65px;
    }

    .logo {
      font-size: 20px;
      font-weight: bold;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      cursor: pointer;
      text-decoration: none;
      flex-shrink: 0;
    }

    .nav-right {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .nav-menu {
      display: flex;
      gap: 4px;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .nav-item {
      padding: 8px 16px;
      cursor: pointer;
      border-radius: 8px;
      transition: all 0.2s;
      font-size: 14px;
      font-weight: 500;
      color: #4a5568;
      display: flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
    }

    .nav-item:hover {
      background: #f3f4f6;
      color: #1f2937;
    }

    .nav-item.active {
      background: #4f46e5;
      color: white;
    }

    .gear-container {
      position: relative;
      margin-left: 8px;
    }

    .gear-icon {
      width: 38px;
      height: 38px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s;
      background: #f3f4f6;
      color: #4a5568;
      font-size: 20px;
    }

    .gear-icon:hover {
      background: #e5e7eb;
      color: #1f2937;
    }

    .dropdown-menu {
      position: absolute;
      top: 45px;
      right: 0;
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.15);
      min-width: 200px;
      overflow: hidden;
      z-index: 1001;
      animation: fadeIn 0.2s ease;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .dropdown-header {
      padding: 12px 16px;
      border-bottom: 1px solid #e9ecef;
      background: #f8f9fa;
    }

    .dropdown-name {
      font-weight: 600;
      font-size: 14px;
      color: #1a1f36;
      margin-bottom: 4px;
    }

    .dropdown-email {
      font-size: 12px;
      color: #6c757d;
    }

    .dropdown-role {
      font-size: 11px;
      color: #4f46e5;
      margin-top: 4px;
    }

    .dropdown-item {
      padding: 12px 16px;
      cursor: pointer;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 14px;
      color: #4a5568;
    }

    .dropdown-item:hover {
      background: #f3f4f6;
    }

    .dropdown-divider {
      height: 1px;
      background: #e9ecef;
      margin: 4px 0;
    }

    .logout-item {
      color: #dc3545;
    }

    .logout-item:hover {
      background: #fee;
    }

    .role-badge {
      display: none;
    }

    .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      font-size: 24px;
      cursor: pointer;
      color: #4a5568;
    }

    .bell-wrapper {
      display: flex;
      align-items: center;
      margin-right: 4px;
    }

    @media (max-width: 768px) {
      .navbar-container {
        padding: 0 16px;
      }

      .mobile-menu-btn {
        display: block;
        order: 1;
      }

      .logo {
        order: 0;
      }

      .nav-right {
        position: fixed;
        top: 65px;
        left: -100%;
        width: 100%;
        background: white;
        flex-direction: column;
        align-items: flex-start;
        padding: 16px;
        transition: 0.3s ease;
        box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
        gap: 12px;
      }

      .nav-right.mobile-open {
        left: 0;
      }

      .nav-menu {
        flex-direction: column;
        width: 100%;
        gap: 8px;
      }

      .nav-item {
        padding: 12px 16px;
        width: 100%;
      }

      .bell-wrapper {
        width: 100%;
        margin-right: 0;
      }

      .gear-container {
        margin-left: 0;
        width: 100%;
        margin-top: 8px;
        border-top: 1px solid #e9ecef;
        padding-top: 12px;
      }

      .gear-icon {
        width: 100%;
        justify-content: center;
        background: #f3f4f6;
        padding: 10px;
      }

      .dropdown-menu {
        position: static;
        box-shadow: none;
        width: 100%;
        margin-top: 8px;
        animation: none;
        border: 1px solid #e9ecef;
      }
    }

    @media (min-width: 769px) {
      .role-badge {
        display: inline-block;
        background: #f3f4f6;
        padding: 5px 12px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 600;
        color: #4f46e5;
        margin-right: 8px;
      }
    }
  `;

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      <style>{styles}</style>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="logo" onClick={() => navigate(currentUserRole === 'hr' ? '/hr/dashboard' : '/applicant/dashboard')}>
            HR Portal
          </div>

          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            ☰
          </button>

          <div className={`nav-right ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <span className="role-badge">
              {currentUserRole === 'hr' ? 'HR Personnel' : 'Job Applicant'}
            </span>

            <ul className="nav-menu">
              {currentMenu.map(item => (
                <li 
                  key={item.name} 
                  className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
                  onClick={() => {
                    navigate(item.path);
                    setMobileMenuOpen(false);
                  }}
                >
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>

            {/* Notification Bell - Only for Applicants */}
            {currentUserRole === 'applicant' && (
              <div className="bell-wrapper">
                <NotificationBell />
              </div>
            )}

            <div className="gear-container" ref={dropdownRef}>
              <div className="gear-icon" onClick={() => setDropdownOpen(!dropdownOpen)}>
                ⚙️
              </div>

              {dropdownOpen && (
                <div className="dropdown-menu">
                  <div className="dropdown-header">
                    <div className="dropdown-name">{userName || 'User'}</div>
                    <div className="dropdown-email">{userEmail || 'user@email.com'}</div>
                    <div className="dropdown-role">
                      {currentUserRole === 'hr' ? 'HR Personnel' : 'Job Applicant'}
                    </div>
                  </div>
                  
                  {/* My Profile - Applicant Only */}
                  {currentUserRole === 'applicant' && (
                    <div className="dropdown-item" onClick={() => {
                      navigate('/applicant/profile');
                      setDropdownOpen(false);
                      setMobileMenuOpen(false);
                    }}>
                      <span>👤</span> My Profile
                    </div>
                  )}
                  
                  {/* Activity Log - HR Only */}
                  {currentUserRole === 'hr' && (
                    <div className="dropdown-item" onClick={() => {
                      navigate('/hr/activitylog');
                      setDropdownOpen(false);
                      setMobileMenuOpen(false);
                    }}>
                      <span>📋</span> Activity Log
                    </div>
                  )}
                  
                  <div className="dropdown-divider"></div>
                  
                  <div className="dropdown-item logout-item" onClick={() => {
                    handleLogout();
                    setDropdownOpen(false);
                  }}>
                    <span>🚪</span> Logout
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;