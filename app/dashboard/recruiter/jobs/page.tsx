'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { useEffect, useState } from 'react';

export default function RecruiterJobs() {
  const [jobs, setJobs] = useState<any[]>([]);

  const fetchJobs = async () => {
    const res = await fetch('/api/jobs?recruiterOnly=true');
    const data = await res.json();
    if (res.ok) setJobs(data.jobs || []);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <DashboardLayout roleTitle="Recruiter">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">My Posted Jobs</h1>
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
              <th className="py-3 px-6">Job Title</th>
              <th className="py-3 px-6">Created At</th>
              <th className="py-3 px-6">Status</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-sm font-light">
            {jobs.map((job) => (
              <tr key={job._id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-6 font-semibold">{job.jobName}</td>
                <td className="py-3 px-6">{new Date(job.createdAt).toLocaleDateString()}</td>
                <td className="py-3 px-6">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    job.status === 'Approved/Active' ? 'bg-green-100 text-green-700' :
                    job.status === 'Pending Approval' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {job.status}
                  </span>
                </td>
              </tr>
            ))}
            {jobs.length === 0 && (
              <tr>
                <td colSpan={3} className="py-6 text-center text-gray-500">You haven't posted any jobs yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
