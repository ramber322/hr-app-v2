import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import JobPostingPage from "./pages/JobPostingPage";
import CandidatePage from "./pages/CandidatePage";
import DashboardApplicantPage from "./pages/DashboardApplicantPage";
import BrowseJobsPage from "./pages/BrowseJobsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/hr/dashboard" element={<DashboardPage />} />
        <Route path="/hr/jobs" element={<JobPostingPage />} />
        <Route path="/hr/candidates" element={<CandidatePage />} />

        <Route path="/applicant/dashboard" element={<DashboardApplicantPage />} />
        <Route path="/applicant/jobs" element={<BrowseJobsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;