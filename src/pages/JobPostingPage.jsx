import { useState } from "react";
import Navbar from "../components/Navbar";

export default function JobPostingPage() {
  // Mock job data
  const [jobs, setJobs] = useState([
    { id: 1, title: "Frontend Developer", department: "Engineering", posted: "2026-06-01" },
    { id: 2, title: "Backend Developer", department: "Engineering", posted: "2026-06-03" },
    { id: 3, title: "Data Analyst", department: "Data", posted: "2026-06-05" },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newJob, setNewJob] = useState({ title: "", department: "" });

  const handleAddJob = () => {
    if (!newJob.title || !newJob.department) return;
    const id = jobs.length + 1;
    setJobs([...jobs, { ...newJob, id, posted: new Date().toISOString().split("T")[0] }]);
    setNewJob({ title: "", department: "" });
    setShowForm(false);
  };

  return (
    <>
      <Navbar userRole="hr" />

      <main className="pt-20 px-6 bg-gray-100 min-h-screen">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Job Postings</h1>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            + Add New Job
          </button>
        </div>

        {/* JOBS TABLE */}
        <div className="bg-white p-6 rounded shadow">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-300">
                <th className="py-2 px-4">Job Title</th>
                <th className="py-2 px-4">Department</th>
                <th className="py-2 px-4">Date Posted</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="py-2 px-4">{job.title}</td>
                  <td className="py-2 px-4">{job.department}</td>
                  <td className="py-2 px-4">{job.posted}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ADD JOB FORM MODAL */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded shadow w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">Add New Job</h2>
              <div className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Job Title"
                  className="border p-2 rounded w-full"
                  value={newJob.title}
                  onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Department"
                  className="border p-2 rounded w-full"
                  value={newJob.department}
                  onChange={(e) => setNewJob({ ...newJob, department: e.target.value })}
                />
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setShowForm(false)}
                    className="px-4 py-2 rounded border hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddJob}
                    className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
                  >
                    Add Job
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  );
}