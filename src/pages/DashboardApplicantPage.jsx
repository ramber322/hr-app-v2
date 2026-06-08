import { useState } from 'react';
import Navbar from "../components/Navbar";

function DashboardApplicantPage() {
  const [applications, setApplications] = useState([
    {
      id: 1,
      jobTitle: "Senior React Developer",
      company: "TechCorp Inc.",
      location: "Remote",
      type: "Full-time",
      appliedDate: "2024-01-20",
      status: "Under Review",
      statusColor: "review",
      description: "Looking for an experienced React developer to join our growing team...",
      skills: ["React", "TypeScript", "Node.js"],
      salary: "$120k - $150k"
    },
    {
      id: 2,
      jobTitle: "UI/UX Designer",
      company: "Creative Studios",
      location: "New York, NY",
      type: "Full-time",
      appliedDate: "2024-01-15",
      status: "Interview Scheduled",
      statusColor: "interview",
      description: "Join our design team to create beautiful user experiences...",
      skills: ["Figma", "Adobe XD", "Prototyping"],
      salary: "$90k - $110k",
      interviewDate: "2024-01-30"
    },
    {
      id: 3,
      jobTitle: "Frontend Developer",
      company: "StartupHub",
      location: "Austin, TX",
      type: "Remote",
      appliedDate: "2024-01-10",
      status: "Rejected",
      statusColor: "rejected",
      description: "Build responsive web applications with modern frameworks...",
      skills: ["JavaScript", "React", "CSS"],
      salary: "$80k - $100k"
    },
    {
      id: 4,
      jobTitle: "Product Manager",
      company: "Innovate Labs",
      location: "San Francisco, CA",
      type: "Full-time",
      appliedDate: "2024-01-05",
      status: "Offer Received",
      statusColor: "offer",
      description: "Lead product development from conception to launch...",
      skills: ["Product Strategy", "Agile", "Data Analysis"],
      salary: "$140k - $160k"
    }
  ]);

  const [savedJobs, setSavedJobs] = useState([
    {
      id: 101,
      jobTitle: "Backend Engineer",
      company: "Cloud Systems",
      location: "Remote",
      type: "Full-time",
      salary: "$130k - $160k",
      savedDate: "2024-01-18"
    },
    {
      id: 102,
      jobTitle: "DevOps Specialist",
      company: "Infra Solutions",
      location: "Seattle, WA",
      type: "Contract",
      salary: "$100 - $120/hr",
      savedDate: "2024-01-16"
    }
  ]);

  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profile, setProfile] = useState({
    name: "John Applicant",
    email: "john.applicant@email.com",
    phone: "(555) 123-4567",
    location: "San Francisco, CA",
    headline: "Passionate Full Stack Developer with 4+ years experience",
    bio: "Experienced software engineer specializing in React and Node.js. Looking for opportunities to grow and contribute to innovative projects.",
    skills: ["JavaScript", "React", "Node.js", "Python", "SQL"],
    experience: [
      {
        company: "Tech Solutions Inc.",
        role: "Frontend Developer",
        period: "2022 - Present",
        description: "Developing responsive web applications using React and modern frameworks."
      },
      {
        company: "Digital Agency Co.",
        role: "Junior Developer",
        period: "2020 - 2022",
        description: "Built and maintained client websites using HTML, CSS, and JavaScript."
      }
    ],
    education: {
      degree: "Bachelor of Science in Computer Science",
      school: "University of Technology",
      year: "2020"
    },
    resume: "john_applicant_resume.pdf"
  });

  const getStatusStyles = (statusColor) => {
    const styles = {
      review: { bg: '#FFF3E0', color: '#E65100', dot: '#FF9800', text: 'Under Review' },
      interview: { bg: '#E3F2FD', color: '#1565C0', dot: '#2196F3', text: 'Interview Scheduled' },
      rejected: { bg: '#FFEBEE', color: '#C62828', dot: '#F44336', text: 'Rejected' },
      offer: { bg: '#E8F5E9', color: '#2E7D32', dot: '#4CAF50', text: 'Offer Received' }
    };
    return styles[statusColor] || styles.review;
  };

  // Styles
  const styles = `
    .applicant-dashboard {
      min-height: 100vh;
      background: #f5f6f8;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      padding-top: 70px;
    }

    .dashboard-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    /* Welcome Section */
    .welcome-section {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 16px;
      padding: 30px;
      margin-bottom: 30px;
      color: white;
    }

    .welcome-section h1 {
      margin: 0 0 10px 0;
      font-size: 28px;
    }

    .welcome-section p {
      margin: 0;
      opacity: 0.9;
      font-size: 16px;
    }

    /* Stats Grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
    }

    .stat-card {
      background: white;
      border-radius: 12px;
      padding: 20px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    }

    .stat-number {
      font-size: 32px;
      font-weight: bold;
      color: #1a1f36;
      display: block;
    }

    .stat-label {
      font-size: 14px;
      color: #6c757d;
      margin-top: 5px;
    }

    /* Section Header */
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .section-header h2 {
      margin: 0;
      font-size: 20px;
      color: #1a1f36;
    }

    .view-all {
      color: #4f46e5;
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
    }

    /* Applications Grid */
    .applications-grid {
      display: grid;
      gap: 16px;
      margin-bottom: 40px;
    }

    .application-card {
      background: white;
      border-radius: 12px;
      padding: 20px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
      transition: all 0.3s ease;
    }

    .application-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 15px;
      flex-wrap: wrap;
      gap: 10px;
    }

    .job-info h3 {
      margin: 0 0 5px 0;
      font-size: 18px;
      color: #1a1f36;
    }

    .company {
      color: #6c757d;
      font-size: 14px;
      margin: 0;
    }

    .status-badge {
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 500;
    }

    .job-details {
      display: flex;
      flex-wrap: wrap;
      gap: 15px;
      margin-bottom: 15px;
      padding-bottom: 15px;
      border-bottom: 1px solid #e9ecef;
    }

    .detail {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 13px;
      color: #6c757d;
    }

    .skills-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 15px;
    }

    .skill {
      background: #f0f0f0;
      padding: 4px 10px;
      border-radius: 15px;
      font-size: 12px;
      color: #495057;
    }

    .card-actions {
      display: flex;
      gap: 10px;
    }

    .view-btn, .withdraw-btn {
      padding: 8px 16px;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
    }

    .view-btn {
      background: #4f46e5;
      color: white;
      border: none;
    }

    .view-btn:hover {
      background: #4338ca;
    }

    .withdraw-btn {
      background: white;
      color: #dc3545;
      border: 1px solid #dc3545;
    }

    .withdraw-btn:hover {
      background: #dc3545;
      color: white;
    }

    /* Saved Jobs Grid */
    .saved-jobs-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
      margin-bottom: 40px;
    }

    .saved-job-card {
      background: white;
      border-radius: 12px;
      padding: 20px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    }

    .saved-job-card h4 {
      margin: 0 0 5px 0;
      font-size: 16px;
      color: #1a1f36;
    }

    .saved-company {
      font-size: 13px;
      color: #6c757d;
      margin-bottom: 10px;
    }

    .saved-details {
      display: flex;
      gap: 10px;
      font-size: 12px;
      color: #6c757d;
      margin-bottom: 15px;
      flex-wrap: wrap;
    }

    .apply-btn, .remove-btn {
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 12px;
      cursor: pointer;
      margin-right: 8px;
    }

    .apply-btn {
      background: #4f46e5;
      color: white;
      border: none;
    }

    .remove-btn {
      background: white;
      color: #6c757d;
      border: 1px solid #dee2e6;
    }

    /* Profile Button */
    .profile-btn {
      position: fixed;
      bottom: 30px;
      right: 30px;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: #4f46e5;
      color: white;
      border: none;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(79,70,229,0.3);
      font-size: 24px;
      transition: all 0.3s;
    }

    .profile-btn:hover {
      transform: scale(1.1);
    }

    /* Modal */
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 20px;
    }

    .modal-content {
      background: white;
      border-radius: 16px;
      max-width: 800px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
      position: relative;
    }

    .modal-header {
      padding: 24px 28px;
      border-bottom: 1px solid #e9ecef;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: sticky;
      top: 0;
      background: white;
    }

    .modal-header h2 {
      margin: 0;
      font-size: 20px;
      font-weight: 600;
      color: #1a1f36;
    }

    .close-modal {
      background: none;
      border: none;
      font-size: 28px;
      cursor: pointer;
      color: #adb5bd;
    }

    .modal-body {
      padding: 28px;
    }

    .profile-avatar {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 32px;
      color: white;
      margin-bottom: 20px;
    }

    .profile-section {
      margin-bottom: 24px;
    }

    .profile-section h4 {
      margin: 0 0 12px 0;
      font-size: 16px;
      color: #1a1f36;
      border-bottom: 2px solid #e9ecef;
      padding-bottom: 8px;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
    }

    .info-label {
      font-size: 12px;
      color: #6c757d;
      display: block;
      margin-bottom: 4px;
    }

    .info-value {
      font-size: 14px;
      color: #212529;
      font-weight: 500;
    }

    .experience-item {
      margin-bottom: 16px;
    }

    .experience-item strong {
      display: block;
      color: #1a1f36;
    }

    .edit-profile-btn {
      width: 100%;
      padding: 12px;
      background: #4f46e5;
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      margin-top: 20px;
    }

    @media (max-width: 768px) {
      .dashboard-container { padding: 15px; }
      .welcome-section { padding: 20px; }
      .stats-grid { grid-template-columns: repeat(2, 1fr); }
      .saved-jobs-grid { grid-template-columns: 1fr; }
      .info-grid { grid-template-columns: 1fr; }
    }
  `;

  const stats = {
    total: applications.length,
    active: applications.filter(a => a.statusColor === 'review' || a.statusColor === 'interview').length,
    interviews: applications.filter(a => a.statusColor === 'interview').length,
    offers: applications.filter(a => a.statusColor === 'offer').length
  };

  return (
    <>
      <Navbar />
      <div className="applicant-dashboard">
        <style>{styles}</style>
        
        <div className="dashboard-container">
          {/* Welcome Section */}
          <div className="welcome-section">
            <h1>Welcome back, {profile.name.split(' ')[0]}! 👋</h1>
            <p>Track your job applications, discover new opportunities, and manage your career journey.</p>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-number">{stats.total}</span>
              <span className="stat-label">Total Applications</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{stats.active}</span>
              <span className="stat-label">Active Applications</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{stats.interviews}</span>
              <span className="stat-label">Interviews</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{stats.offers}</span>
              <span className="stat-label">Offers Received</span>
            </div>
          </div>

          {/* My Applications */}
          <div className="section-header">
            <h2>My Applications</h2>
            <a href="#" className="view-all">View All →</a>
          </div>

          <div className="applications-grid">
            {applications.map(app => {
              const statusStyle = getStatusStyles(app.statusColor);
              return (
                <div key={app.id} className="application-card">
                  <div className="card-header">
                    <div className="job-info">
                      <h3>{app.jobTitle}</h3>
                      <p className="company">{app.company}</p>
                    </div>
                    <div className="status-badge" style={{ backgroundColor: statusStyle.bg, color: statusStyle.color }}>
                      {statusStyle.text}
                    </div>
                  </div>
                  
                  <div className="job-details">
                    <span className="detail">📍 {app.location}</span>
                    <span className="detail">⏰ {app.type}</span>
                    <span className="detail">💰 {app.salary}</span>
                    <span className="detail">📅 Applied: {app.appliedDate}</span>
                    {app.interviewDate && (
                      <span className="detail">🎯 Interview: {app.interviewDate}</span>
                    )}
                  </div>

                  <div className="skills-list">
                    {app.skills.map((skill, idx) => (
                      <span key={idx} className="skill">{skill}</span>
                    ))}
                  </div>

                  <div className="card-actions">
                    <button className="view-btn">View Details</button>
                    <button className="withdraw-btn">Withdraw</button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Saved Jobs */}
          <div className="section-header">
            <h2>Saved Jobs</h2>
            <a href="#" className="view-all">Browse More Jobs →</a>
          </div>

          <div className="saved-jobs-grid">
            {savedJobs.map(job => (
              <div key={job.id} className="saved-job-card">
                <h4>{job.jobTitle}</h4>
                <p className="saved-company">{job.company}</p>
                <div className="saved-details">
                  <span>📍 {job.location}</span>
                  <span>⏰ {job.type}</span>
                  <span>💰 {job.salary}</span>
                </div>
                <div>
                  <button className="apply-btn">Apply Now</button>
                  <button className="remove-btn">Remove</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Profile Button */}
        <button className="profile-btn" onClick={() => setShowProfileModal(true)}>
          👤
        </button>

        {/* Profile Modal */}
        {showProfileModal && (
          <div className="modal-overlay" onClick={() => setShowProfileModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>My Profile</h2>
                <button className="close-modal" onClick={() => setShowProfileModal(false)}>×</button>
              </div>
              <div className="modal-body">
                <div className="profile-avatar">
                  {profile.name.charAt(0)}
                </div>

                <div className="profile-section">
                  <h4>Personal Information</h4>
                  <div className="info-grid">
                    <div>
                      <span className="info-label">Full Name</span>
                      <span className="info-value">{profile.name}</span>
                    </div>
                    <div>
                      <span className="info-label">Email</span>
                      <span className="info-value">{profile.email}</span>
                    </div>
                    <div>
                      <span className="info-label">Phone</span>
                      <span className="info-value">{profile.phone}</span>
                    </div>
                    <div>
                      <span className="info-label">Location</span>
                      <span className="info-value">{profile.location}</span>
                    </div>
                  </div>
                </div>

                <div className="profile-section">
                  <h4>Professional Summary</h4>
                  <p style={{ fontSize: 14, lineHeight: 1.5, margin: 0 }}>{profile.headline}</p>
                  <p style={{ fontSize: 13, color: '#6c757d', marginTop: 8 }}>{profile.bio}</p>
                </div>

                <div className="profile-section">
                  <h4>Skills</h4>
                  <div className="skills-list">
                    {profile.skills.map((skill, idx) => (
                      <span key={idx} className="skill">{skill}</span>
                    ))}
                  </div>
                </div>

                <div className="profile-section">
                  <h4>Work Experience</h4>
                  {profile.experience.map((exp, idx) => (
                    <div key={idx} className="experience-item">
                      <strong>{exp.role}</strong>
                      <div style={{ fontSize: 13, color: '#6c757d' }}>{exp.company} | {exp.period}</div>
                      <p style={{ fontSize: 13, margin: '5px 0 0 0' }}>{exp.description}</p>
                    </div>
                  ))}
                </div>

                <div className="profile-section">
                  <h4>Education</h4>
                  <strong>{profile.education.degree}</strong>
                  <div style={{ fontSize: 13, color: '#6c757d' }}>{profile.education.school} | {profile.education.year}</div>
                </div>

                <div className="profile-section">
                  <h4>Resume</h4>
                  <button className="view-btn" style={{ background: '#e9ecef', color: '#495057' }}>
                    📄 Download Resume ({profile.resume})
                  </button>
                </div>

                <button className="edit-profile-btn">Edit Profile</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default DashboardApplicantPage;