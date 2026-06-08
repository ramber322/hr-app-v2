import { useState } from 'react';
import Navbar from "../components/Navbar";

function CandidatePage() {
  const [candidates, setCandidates] = useState([
    {
      id: 1,
      name: "Adam Trantow",
      company: "Mohr, Langworth and Hills",
      role: "UI Designer",
      verified: true,
      status: "Active",
      email: "adam.trantow@email.com",
      phone: "(555) 123-4567",
      location: "New York, NY",
      appliedDate: "2024-01-20",
      experience: "5 years",
      skills: ["Figma", "Adobe XD", "Sketch", "UI Design"],
      resume: "adam_trantow_resume.pdf",
      coverLetter: "Passionate about creating intuitive user experiences...",
      notes: "Strong portfolio, good cultural fit"
    },
    {
      id: 2,
      name: "Angel Rolison-Kulas",
      company: "Koch and Sons",
      role: "UI Designer",
      verified: true,
      status: "Active",
      email: "angel.rolison@email.com",
      phone: "(555) 234-5678",
      location: "Chicago, IL",
      appliedDate: "2024-01-19",
      experience: "7 years",
      skills: ["Figma", "Prototyping", "User Research", "Wireframing"],
      resume: "angel_rolison_resume.pdf",
      coverLetter: "Award-winning designer with 7+ years experience...",
      notes: "Excellent communication, schedule interview"
    },
    {
      id: 3,
      name: "Betty Hammes",
      company: "Waelchi - VonRueden",
      role: "UI Designer",
      verified: true,
      status: "Active",
      email: "betty.hammes@email.com",
      phone: "(555) 345-6789",
      location: "Austin, TX",
      appliedDate: "2024-01-18",
      experience: "4 years",
      skills: ["UI Design", "Illustrator", "Photoshop", "Figma"],
      resume: "betty_hammes_resume.pdf",
      coverLetter: "Creative designer looking to bring fresh ideas...",
      notes: "Strong visual design skills"
    },
    {
      id: 4,
      name: "Billy Braun",
      company: "White, Cassin and Goldner",
      role: "UI Designer",
      verified: false,
      status: "Banned",
      email: "billy.braun@email.com",
      phone: "(555) 456-7890",
      location: "Los Angeles, CA",
      appliedDate: "2024-01-15",
      experience: "3 years",
      skills: ["Web Design", "Figma", "HTML/CSS"],
      resume: "billy_braun_resume.pdf",
      coverLetter: "Enthusiastic designer eager to learn...",
      notes: "Needs more experience, follow up in 6 months"
    }
  ]);

  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getSortIcon = (field) => {
    if (sortField !== field) return '↕️';
    return sortDirection === 'asc' ? '↑' : '↓';
  };

  const updateCandidateStatus = (candidateId, newStatus) => {
    setCandidates(candidates.map(candidate =>
      candidate.id === candidateId ? { ...candidate, status: newStatus } : candidate
    ));
    if (selectedCandidate && selectedCandidate.id === candidateId) {
      setSelectedCandidate({ ...selectedCandidate, status: newStatus });
    }
  };

  const filteredAndSortedCandidates = candidates
    .filter(candidate => 
      candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.role.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      
      if (typeof aVal === 'boolean') {
        aVal = aVal ? 1 : 0;
        bVal = bVal ? 1 : 0;
      }
      
      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

  // Styles - Updated to account for navbar
  const styles = `
    .candidate-page {
      min-height: 100vh;
      background: #f5f6f8;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      padding-top: 70px; /* Add space for fixed navbar */
    }

    .candidate-container {
      max-width: 1400px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
      overflow: hidden;
    }

    /* Header */
    .page-header {
      padding: 24px 32px;
      border-bottom: 1px solid #e9ecef;
      background: white;
    }

    .page-header h1 {
      margin: 0 0 8px 0;
      font-size: 24px;
      font-weight: 600;
      color: #1a1f36;
    }

    .job-context {
      margin: 0;
      color: #6c757d;
      font-size: 14px;
    }

    .job-context strong {
      color: #4f46e5;
      font-weight: 600;
    }

    /* Search Bar */
    .search-section {
      padding: 20px 32px;
      border-bottom: 1px solid #e9ecef;
      background: white;
    }

    .search-input {
      width: 100%;
      max-width: 350px;
      padding: 10px 16px;
      border: 1px solid #dee2e6;
      border-radius: 8px;
      font-size: 14px;
      transition: all 0.2s ease;
    }

    .search-input:focus {
      outline: none;
      border-color: #4f46e5;
      box-shadow: 0 0 0 3px rgba(79,70,229,0.1);
    }

    .search-input::placeholder {
      color: #adb5bd;
    }

    /* Table */
    .candidates-table-wrapper {
      overflow-x: auto;
    }

    .candidates-table {
      width: 100%;
      border-collapse: collapse;
    }

    .candidates-table th {
      text-align: left;
      padding: 16px 20px;
      background: #f8f9fa;
      font-weight: 600;
      font-size: 13px;
      color: #495057;
      border-bottom: 1px solid #e9ecef;
      cursor: pointer;
      user-select: none;
      transition: background 0.2s ease;
    }

    .candidates-table th:hover {
      background: #e9ecef;
    }

    .candidates-table td {
      padding: 16px 20px;
      border-bottom: 1px solid #f0f0f0;
      font-size: 14px;
      color: #212529;
    }

    .candidates-table tr:hover {
      background: #f8f9fa;
    }

    /* Name cell */
    .name-cell {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 600;
      font-size: 14px;
      flex-shrink: 0;
    }

    .name-info {
      display: flex;
      flex-direction: column;
    }

    .name {
      font-weight: 600;
      color: #1a1f36;
    }

    /* Verified badge */
    .verified-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 18px;
      height: 18px;
      background: #4f46e5;
      border-radius: 50%;
      color: white;
      font-size: 11px;
      margin-left: 6px;
    }

    /* Status badges */
    .status-badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 30px;
      font-size: 12px;
      font-weight: 500;
    }

    .status-active {
      background: #e6f7e6;
      color: #2e7d32;
    }

    .status-banned {
      background: #fee;
      color: #c62828;
    }

    /* View button */
    .view-btn {
      padding: 6px 16px;
      background: white;
      border: 1px solid #4f46e5;
      color: #4f46e5;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .view-btn:hover {
      background: #4f46e5;
      color: white;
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
      max-width: 700px;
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
      transition: color 0.2s;
    }

    .close-modal:hover {
      color: #495057;
    }

    .modal-body {
      padding: 28px;
    }

    .info-section {
      margin-bottom: 28px;
    }

    .info-section h4 {
      margin: 0 0 16px 0;
      font-size: 16px;
      font-weight: 600;
      color: #1a1f36;
      padding-bottom: 8px;
      border-bottom: 2px solid #e9ecef;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
    }

    .info-item {
      display: flex;
      flex-direction: column;
    }

    .info-label {
      font-size: 12px;
      color: #6c757d;
      margin-bottom: 4px;
    }

    .info-value {
      font-size: 14px;
      color: #212529;
      font-weight: 500;
    }

    .skills-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .skill-tag {
      background: #f0f0f0;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      color: #495057;
    }

    .cover-letter {
      background: #f8f9fa;
      padding: 16px;
      border-radius: 10px;
      margin-top: 12px;
      font-style: italic;
      font-size: 14px;
      color: #495057;
      line-height: 1.5;
    }

    .notes-textarea {
      width: 100%;
      padding: 12px;
      border: 1px solid #dee2e6;
      border-radius: 8px;
      font-size: 14px;
      font-family: inherit;
      resize: vertical;
    }

    .notes-textarea:focus {
      outline: none;
      border-color: #4f46e5;
    }

    .status-select {
      padding: 8px 16px;
      border-radius: 8px;
      border: 1px solid #dee2e6;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      background: white;
    }

    .modal-actions {
      display: flex;
      gap: 12px;
      margin-top: 24px;
      flex-wrap: wrap;
    }

    .email-btn, .schedule-btn, .offer-btn {
      padding: 10px 20px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 500;
      font-size: 14px;
      transition: all 0.2s ease;
    }

    .email-btn {
      background: #4f46e5;
      color: white;
    }

    .email-btn:hover {
      background: #4338ca;
    }

    .schedule-btn {
      background: #10b981;
      color: white;
    }

    .schedule-btn:hover {
      background: #059669;
    }

    .offer-btn {
      background: #f59e0b;
      color: white;
    }

    .offer-btn:hover {
      background: #d97706;
    }

    .download-btn {
      background: #e9ecef;
      color: #495057;
      padding: 8px 16px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 13px;
    }

    .empty-state {
      text-align: center;
      padding: 60px;
      color: #adb5bd;
    }

    @media (max-width: 768px) {
      .candidate-page { padding-top: 60px; }
      .page-header { padding: 20px; }
      .search-section { padding: 15px 20px; }
      .candidates-table th,
      .candidates-table td { padding: 12px 15px; }
      .info-grid { grid-template-columns: 1fr; }
      .modal-body { padding: 20px; }
    }
  `;

  return (
    <>
     <Navbar userRole="hr" />
      <div className="candidate-page">
        <style>{styles}</style>
        <div className="candidate-container">
          {/* Header */}
          <div className="page-header">
            <h1>Candidates</h1>
            <p className="job-context">
              Viewing candidates for: <strong>UI Designer Position</strong>
            </p>
          </div>

          {/* Search */}
          <div className="search-section">
            <input
              type="text"
              className="search-input"
              placeholder="Search user..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Table */}
          <div className="candidates-table-wrapper">
            <table className="candidates-table">
              <thead>
                <tr>
                  <th onClick={() => handleSort('name')}>
                    Name {getSortIcon('name')}
                  </th>
                  <th onClick={() => handleSort('company')}>
                    Company {getSortIcon('company')}
                  </th>
                  <th onClick={() => handleSort('role')}>
                    Role {getSortIcon('role')}
                  </th>
                  <th onClick={() => handleSort('verified')}>
                    Verified {getSortIcon('verified')}
                  </th>
                  <th onClick={() => handleSort('status')}>
                    Status {getSortIcon('status')}
                  </th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAndSortedCandidates.length > 0 ? (
                  filteredAndSortedCandidates.map(candidate => (
                    <tr key={candidate.id}>
                      <td>
                        <div className="name-cell">
                          <div className="avatar">
                            {candidate.name.charAt(0)}
                          </div>
                          <div className="name-info">
                            <span className="name">{candidate.name}</span>
                          </div>
                        </div>
                      </td>
                      <td>{candidate.company}</td>
                      <td>{candidate.role}</td>
                      <td>
                        {candidate.verified ? (
                          <span className="verified-badge">✓</span>
                        ) : (
                          <span style={{ color: '#adb5bd' }}>—</span>
                        )}
                      </td>
                      <td>
                        <span className={`status-badge ${candidate.status === 'Active' ? 'status-active' : 'status-banned'}`}>
                          {candidate.status}
                        </span>
                      </td>
                      <td>
                        <button className="view-btn" onClick={() => setSelectedCandidate(candidate)}>
                          View Profile
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6">
                      <div className="empty-state">
                        No candidates found
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* View Profile Modal */}
        {selectedCandidate && (
          <div className="modal-overlay" onClick={() => setSelectedCandidate(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Candidate Profile</h2>
                <button className="close-modal" onClick={() => setSelectedCandidate(null)}>×</button>
              </div>
              <div className="modal-body">
                <div className="info-section">
                  <h4>Personal Information</h4>
                  <div className="info-grid">
                    <div className="info-item">
                      <span className="info-label">Full Name</span>
                      <span className="info-value">{selectedCandidate.name}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Email</span>
                      <span className="info-value">{selectedCandidate.email}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Phone</span>
                      <span className="info-value">{selectedCandidate.phone}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Location</span>
                      <span className="info-value">{selectedCandidate.location}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Current Company</span>
                      <span className="info-value">{selectedCandidate.company}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Role</span>
                      <span className="info-value">{selectedCandidate.role}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Experience</span>
                      <span className="info-value">{selectedCandidate.experience}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Applied Date</span>
                      <span className="info-value">{selectedCandidate.appliedDate}</span>
                    </div>
                  </div>
                </div>

                <div className="info-section">
                  <h4>Skills</h4>
                  <div className="skills-list">
                    {selectedCandidate.skills.map((skill, idx) => (
                      <span key={idx} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>

                <div className="info-section">
                  <h4>Cover Letter</h4>
                  <div className="cover-letter">
                    "{selectedCandidate.coverLetter}"
                  </div>
                </div>

                <div className="info-section">
                  <h4>Resume</h4>
                  <button className="download-btn">📄 Download Resume ({selectedCandidate.resume})</button>
                </div>

                <div className="info-section">
                  <h4>HR Notes</h4>
                  <textarea
                    className="notes-textarea"
                    defaultValue={selectedCandidate.notes}
                    rows="3"
                    placeholder="Add interview notes, feedback, etc..."
                  />
                </div>

                <div className="info-section">
                  <h4>Update Status</h4>
                  <select
                    className="status-select"
                    value={selectedCandidate.status}
                    onChange={(e) => updateCandidateStatus(selectedCandidate.id, e.target.value)}
                  >
                    <option value="Active">Active</option>
                    <option value="Banned">Banned</option>
                  </select>
                </div>

                <div className="modal-actions">
                  <button className="email-btn">✉️ Send Email</button>
                  <button className="schedule-btn">📅 Schedule Interview</button>
                  <button className="offer-btn">🎉 Send Offer</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default CandidatePage;