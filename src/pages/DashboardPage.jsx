import Navbar from "../components/Navbar"; // assuming you made Navbar.jsx
import { useState } from "react";

export default function DashboardPage() {
  // Mock data
  const stats = [
    { name: "Total Jobs", value: 12 },
    { name: "Total Applicants", value: 45 },
    { name: "Messages", value: 7 },
  ];

  const recentApplications = [
    { id: 1, name: "Alice Johnson", job: "Frontend Developer", date: "2026-06-01" },
    { id: 2, name: "Bob Smith", job: "Backend Developer", date: "2026-06-03" },
    { id: 3, name: "Charlie Lee", job: "Data Analyst", date: "2026-06-05" },
  ];

  return (
    <>
      <Navbar userRole="hr" />

      {/* PAGE CONTENT */}
      <main className="pt-20 px-6 bg-gray-100 min-h-screen">
        <h1 className="text-3xl font-bold mb-6">HR Dashboard</h1>

        {/* STAT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.name}
              className="bg-white p-6 rounded shadow hover:shadow-lg transition"
            >
              <p className="text-gray-500">{stat.name}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* RECENT APPLICATIONS TABLE */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Recent Applications</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-300">
                  <th className="py-2 px-4">Applicant Name</th>
                  <th className="py-2 px-4">Job</th>
                  <th className="py-2 px-4">Date Applied</th>
                </tr>
              </thead>
              <tbody>
                {recentApplications.map((app) => (
                  <tr key={app.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-2 px-4">{app.name}</td>
                    <td className="py-2 px-4">{app.job}</td>
                    <td className="py-2 px-4">{app.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
}