"use client";

import { useEffect, useState } from "react";

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      const res = await fetch("http://localhost:5000/api/jobs");
      const data = await res.json();
      setJobs(data);
    };

    fetchJobs();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">
      
      {/* HEADER */}
      <h1 className="text-2xl font-bold mb-6">
        All Jobs
      </h1>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full border border-zinc-800 rounded-lg overflow-hidden">

          {/* HEAD */}
          <thead className="bg-zinc-900 text-left text-sm text-zinc-300">
            <tr>
              <th className="p-3">Title</th>
              <th className="p-3">Category</th>
              <th className="p-3">Type</th>
              <th className="p-3">Salary</th>
              <th className="p-3">Location</th>
              <th className="p-3">Mode</th>
              <th className="p-3">Deadline</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {jobs.map((job) => (
              <tr
                key={job._id}
                className="border-t border-zinc-800 hover:bg-zinc-900 transition"
              >
                <td className="p-3 font-medium">
                  {job.title}
                </td>

                <td className="p-3 text-zinc-300">
                  {job.category}
                </td>

                <td className="p-3 text-zinc-300">
                  {job.jobType}
                </td>

                <td className="p-3 text-zinc-300">
                  {job.minSalary} - {job.maxSalary} {job.currency}
                </td>

                <td className="p-3 text-zinc-300">
                  {job.isRemote
                    ? "Remote"
                    : `${job.city}, ${job.country}`}
                </td>

                <td className="p-3">
                  {job.isRemote ? (
                    <span className="text-green-400">
                      Remote
                    </span>
                  ) : (
                    <span className="text-green-400">
                      Active
                    </span>
                  )}
                </td>

                <td className="p-3 text-zinc-300">
                  {job.deadline}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}