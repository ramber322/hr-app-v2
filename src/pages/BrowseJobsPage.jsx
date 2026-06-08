import { useState } from 'react';
import Navbar from "../components/Navbar";

function BrowseJobsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [showApplyModal, setShowApplyModal] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: "Administrative Officer IV",
      department: "Administration",
      location: "Manila",
      type: "Permanent",
      salary: "SG 15 - ₱36,619",
      postedDate: "2024-01-15",
      deadline: "2024-02-15",
      description: "Responsible for administrative and clerical tasks, records management, and office coordination.",
      requirements: [
        "Bachelor's degree in Public Administration or related field",
        "At least 2 years of relevant experience",
        "Career Service Professional Eligibility",
        "Proficient in MS Office applications"
      ],
      vacancies: 2,
      status: "Open"
    },
    {
      id: 2,
      title: "HR Assistant II",
      department: "Human Resources",
      location: "Quezon City",
      type: "Permanent",
      salary: "SG 8 - ₱19,744",
      postedDate: "2024-01-14",
      deadline: "2024-02-14",
      description: "Assist in recruitment, employee records, and HR administrative functions.",
      requirements: [
        "Bachelor's degree in Psychology or HRM",
        "CSC Eligibility",
        "Good communication skills"
      ],
      vacancies: 3,
      status: "Open"
    },
    {
      id: 3,
      title: "Accountant III",
      department: "Finance",
      location: "Makati",
      type: "Permanent",
      salary: "SG 19 - ₱51,357",
      postedDate: "2024-01-12",
      deadline: "2024-02-12",
      description: "Manage financial records, budget preparation, and financial reporting.",
      requirements: [
        "Bachelor's degree in Accountancy",
        "CPA License",
        "2 years relevant experience"
      ],
      vacancies: 1,
      status: "Open"
    },
    {
      id: 4,
      title: "IT Officer I",
      department: "Information Technology",
      location: "Taguig",
      type: "Contractual",
      salary: "SG 11 - ₱27,000",
      postedDate: "2024-01-10",
      deadline: "2024-01-30",
      description: "Maintain IT infrastructure, provide technical support, and manage systems.",
      requirements: [
        "Bachelor's degree in IT or Computer Science",
        "Knowledge of network administration",
        "CSC Eligibility"
      ],
      vacancies: 1,
      status: "Closing Soon"
    },
    {
      id: 5,
      title: "Project Development Officer II",
      department: "Planning",
      location: "Pasig",
      type: "Permanent",
      salary: "SG 15 - ₱36,619",
      postedDate: "2024-01-08",
      deadline: "2024-02-08",
      description: "Develop and monitor project proposals and implementation.",
      requirements: [
        "Bachelor's degree in Economics or Planning",
        "CSC Eligibility",
        "Strong analytical skills"
      ],
      vacancies: 2,
      status: "Open"
    },
    {
      id: 6,
      title: "Legal Assistant I",
      department: "Legal",
      location: "Manila",
      type: "Permanent",
      salary: "SG 10 - ₱23,176",
      postedDate: "2024-01-05",
      deadline: "2024-02-05",
      description: "Provide legal research and administrative support to the legal office.",
      requirements: [
        "Bachelor's degree in Legal Management or Political Science",
        "CSC Eligibility",
        "Attention to detail"
      ],
      vacancies: 1,
      status: "Open"
    }
  ]);

  const locations = ['All', ...new Set(jobs.map(job => job.location))];
  const types = ['All', ...new Set(jobs.map(job => job.type))];
  const departments = ['All', ...new Set(jobs.map(job => job.department))];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = selectedLocation === 'All' || job.location === selectedLocation;
    const matchesType = selectedType === 'All' || job.type === selectedType;
    const matchesDepartment = selectedDepartment === 'All' || job.department === selectedDepartment;
    
    return matchesSearch && matchesLocation && matchesType && matchesDepartment;
  });

  const handleApply = (job) => {
    setSelectedJob(job);
    setShowApplyModal(true);
  };

  const handleSubmitApplication = () => {
    setShowApplyModal(false);
    setShowSuccessModal(true);
    setTimeout(() => setShowSuccessModal(false), 3000);
  };

  const getDaysLeft = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const styles = `
    .browse-jobs-page {
      min-height: 100vh;
      background: #f5f6f8;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      padding-top: 70px;
    }

    .browse-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 20px;
    }

    /* Header */
    .page-header {
      margin-bottom: 30px;
    }

    .page-header h1 {
      margin: 0 0 8px 0;
      font-size: 28px;
      color: #1a1f36;
    }

    .page-header p {
      margin: 0;
      color: #6c757d;
      font-size: 16px;
    }

    /* Search Section */
    .search-section {
      background: white;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 20px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    }

    .search-input {
      width: 100%;
      padding: 12px 16px;
      border: 1px solid #dee2e6;
      border-radius: 8px;
      font-size: 14px;
      margin-bottom: 15px;
    }

    .search-input:focus {
      outline: none;
      border-color: #4f46e5;
    }

    .filters {
      display: flex;
      gap: 15px;
      flex-wrap: wrap;
    }

    .filter-select {
      padding: 8px 12px;
      border: 1px solid #dee2e6;
      border-radius: 6px;
      font-size: 13px;
      background: white;
      cursor: pointer;
    }

    /* Stats Bar */
    .stats-bar {
      background: white;
      border-radius: 12px;
      padding: 15px 20px;
      margin-bottom: 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
    }

    .result-count {
      font-size: 14px;
      color: #6c757d;
    }

    .result-count strong {
      color: #1a1f36;
    }

    /* Jobs Grid */
    .jobs-grid {
      display: grid;
      gap: 20px;
    }

    .job-card {
      background: white;
      border-radius: 12px;
      padding: 24px;
      transition: all 0.3s ease;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    }

    .job-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    .job-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 15px;
      flex-wrap: wrap;
      gap: 10px;
    }

    .job-title-section h2 {
      margin: 0 0 8px 0;
      font-size: 20px;
      color: #1a1f36;
    }

    .job-department {
      display: inline-block;
      background: #e9ecef;
      padding: 4px 12px;
      border-radius: 15px;
      font-size: 12px;
      color: #495057;
    }

    .deadline-badge {
      text-align: right;
    }

    .deadline {
      font-size: 12px;
      padding: 4px 12px;
      border-radius: 15px;
      display: inline-block;
    }

    .deadline-urgent {
      background: #fee;
      color: #c62828;
    }

    .deadline-normal {
      background: #e3f2fd;
      color: #1565c0;
    }

    .job-details {
      display: flex;
      flex-wrap: wrap;
      gap: 20px;
      margin-bottom: 20px;
      padding-bottom: 15px;
      border-bottom: 1px solid #e9ecef;
    }

    .detail-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 14px;
      color: #6c757d;
    }

    .job-description {
      margin-bottom: 20px;
    }

    .job-description p {
      margin: 0 0 10px 0;
      font-size: 14px;
      color: #495057;
      line-height: 1.5;
    }

    .requirements {
      margin-bottom: 20px;
    }

    .requirements h4 {
      margin: 0 0 10px 0;
      font-size: 14px;
      color: #1a1f36;
    }

    .requirements ul {
      margin: 0;
      padding-left: 20px;
    }

    .requirements li {
      font-size: 13px;
      color: #6c757d;
      margin-bottom: 5px;
    }

    .vacancies {
      margin-bottom: 20px;
      font-size: 13px;
      color: #4f46e5;
      font-weight: 500;
    }

    .apply-btn {
      padding: 10px 24px;
      background: #4f46e5;
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.2s;
    }

    .apply-btn:hover {
      background: #4338ca;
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
      max-width: 600px;
      width: 100%;
      max-height: 85vh;
      overflow-y: auto;
    }

    .modal-header {
      padding: 20px 24px;
      border-bottom: 1px solid #e9ecef;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .modal-header h3 {
      margin: 0;
      font-size: 20px;
      color: #1a1f36;
    }

    .close-modal {
      background: none;
      border: none;
      font-size: 24px;
      cursor: pointer;
      color: #adb5bd;
    }

    .modal-body {
      padding: 24px;
    }

    .form-group {
      margin-bottom: 20px;
    }

    .form-group label {
      display: block;
      margin-bottom: 8px;
      font-size: 14px;
      font-weight: 500;
      color: #1a1f36;
    }

    .form-group input, .form-group textarea, .form-group select {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid #dee2e6;
      border-radius: 8px;
      font-size: 14px;
    }

    .form-group textarea {
      resize: vertical;
    }

    .upload-area {
      border: 2px dashed #dee2e6;
      border-radius: 8px;
      padding: 20px;
      text-align: center;
      cursor: pointer;
    }

    .modal-actions {
      display: flex;
      gap: 12px;
      margin-top: 24px;
    }

    .submit-btn, .cancel-btn {
      padding: 10px 20px;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
    }

    .submit-btn {
      background: #4f46e5;
      color: white;
      border: none;
      flex: 1;
    }

    .cancel-btn {
      background: white;
      color: #6c757d;
      border: 1px solid #dee2e6;
      flex: 1;
    }

    /* Success Toast */
    .success-toast {
      position: fixed;
      bottom: 30px;
      right: 30px;
      background: #10b981;
      color: white;
      padding: 12px 24px;
      border-radius: 8px;
      z-index: 1100;
      animation: slideIn 0.3s ease;
    }

    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }

    .empty-state {
      text-align: center;
      padding: 60px;
      background: white;
      border-radius: 12px;
      color: #adb5bd;
    }

    @media (max-width: 768px) {
      .browse-container { padding: 15px; }
      .job-header { flex-direction: column; }
      .deadline-badge { text-align: left; }
      .job-details { gap: 10px; }
    }
  `;

  return (
    <>
      <Navbar />
      <div className="browse-jobs-page">
        <style>{styles}</style>
        
        <div className="browse-container">
          <div className="page-header">
            <h1>Browse Job Vacancies</h1>
            <p>Find your next career opportunity in government service</p>
          </div>

          {/* Search and Filters */}
          <div className="search-section">
            <input
              type="text"
              className="search-input"
              placeholder="Search by job title, department, or keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="filters">
              <select 
                className="filter-select" 
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
              >
                {locations.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
              <select 
                className="filter-select"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
              >
                {types.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <select 
                className="filter-select"
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Results Stats */}
          <div className="stats-bar">
            <div className="result-count">
              Showing <strong>{filteredJobs.length}</strong> of <strong>{jobs.length}</strong> job vacancies
            </div>
          </div>

          {/* Jobs List */}
          <div className="jobs-grid">
            {filteredJobs.length > 0 ? (
              filteredJobs.map(job => {
                const daysLeft = getDaysLeft(job.deadline);
                const isUrgent = daysLeft <= 7;
                
                return (
                  <div key={job.id} className="job-card">
                    <div className="job-header">
                      <div className="job-title-section">
                        <h2>{job.title}</h2>
                        <span className="job-department">{job.department}</span>
                      </div>
                      <div className="deadline-badge">
                        <span className={`deadline ${isUrgent ? 'deadline-urgent' : 'deadline-normal'}`}>
                          {daysLeft} days left to apply
                        </span>
                      </div>
                    </div>

                    <div className="job-details">
                      <span className="detail-item">📍 {job.location}</span>
                      <span className="detail-item">⏰ {job.type}</span>
                      <span className="detail-item">💰 {job.salary}</span>
                      <span className="detail-item">📅 Posted: {job.postedDate}</span>
                      <span className="detail-item">⏳ Deadline: {job.deadline}</span>
                    </div>

                    <div className="job-description">
                      <p>{job.description}</p>
                    </div>

                    <div className="requirements">
                      <h4>Requirements:</h4>
                      <ul>
                        {job.requirements.map((req, idx) => (
                          <li key={idx}>{req}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="vacancies">
                      📌 Vacancies: {job.vacancies} position(s)
                    </div>

                    <button className="apply-btn" onClick={() => handleApply(job)}>
                      Apply Now
                    </button>
                  </div>
                );
              })
            ) : (
              <div className="empty-state">
                <p>No job vacancies found matching your criteria</p>
                <p style={{ fontSize: 13, marginTop: 8 }}>Try adjusting your filters or search term</p>
              </div>
            )}
          </div>
        </div>

        {/* Apply Modal */}
        {showApplyModal && selectedJob && (
          <div className="modal-overlay" onClick={() => setShowApplyModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Apply for {selectedJob.title}</h3>
                <button className="close-modal" onClick={() => setShowApplyModal(false)}>×</button>
              </div>
              <div className="modal-body">
                <form>
                  <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" defaultValue="John Applicant" required />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" defaultValue="john.applicant@email.com" required />
                  </div>
                  <div className="form-group">
                    <label>Contact Number</label>
                    <input type="tel" defaultValue="09123456789" required />
                  </div>
                  <div className="form-group">
                    <label>Cover Letter (Optional)</label>
                    <textarea rows="4" placeholder="Tell us why you're a great fit for this position..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>Upload Requirements</label>
                    <div className="upload-area">
                      📄 Click or drag files here to upload<br />
                      <small style={{ color: '#6c757d' }}>Resume, Transcript, Certificates (PDF, DOC, DOCX)</small>
                    </div>
                  </div>
                  <div className="modal-actions">
                    <button type="button" className="submit-btn" onClick={handleSubmitApplication}>
                      Submit Application
                    </button>
                    <button type="button" className="cancel-btn" onClick={() => setShowApplyModal(false)}>
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Success Toast */}
        {showSuccessModal && (
          <div className="success-toast">
            ✓ Application submitted successfully!
          </div>
        )}
      </div>
    </>
  );
}

export default BrowseJobsPage;