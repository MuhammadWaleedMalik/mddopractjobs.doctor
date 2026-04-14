'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

export default function AdminJobs() {
  const [jobs, setJobs] = useState<any[]>([]);

  const fetchJobs = async () => {
    const res = await fetch('/api/admin/jobs');
    const data = await res.json();
    if (res.ok) setJobs(data.jobs || []);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const updateJobStatus = async (jobId: string, status: string) => {
    try {
      const res = await fetch('/api/admin/jobs', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobId, status }),
      });
      if (res.ok) {
        toast.success(`Job marked as ${status}`);
        fetchJobs();
      } else {
        toast.error('Failed to update job');
      }
    } catch (error) {
      toast.error('Error updating job');
    }
  };

  return (
    <DashboardLayout roleTitle="Admin">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Manage Jobs</h1>
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
              <th className="py-3 px-6">Job Title</th>
              <th className="py-3 px-6">Company</th>
              <th className="py-3 px-6">Status</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-sm font-light">
            {jobs.map((job) => (
              <tr key={job._id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-6 font-semibold">{job.jobName}</td>
                <td className="py-3 px-6">{job.recruiterId?.companyName || 'Unknown'}</td>
                <td className="py-3 px-6">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    job.status === 'Approved/Active' ? 'bg-green-100 text-green-700' :
                    job.status === 'Pending Approval' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {job.status}
                  </span>
                </td>
                <td className="py-3 px-6 text-center space-x-2">
                  <button onClick={() => updateJobStatus(job._id, 'Approved/Active')} className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition">Approve</button>
                  <button onClick={() => updateJobStatus(job._id, 'Closed')} className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600 transition">Close</button>
                  <button onClick={() => updateJobStatus(job._id, 'Deleted')} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition">Delete</button>
                </td>
              </tr>
            ))}
            {jobs.length === 0 && (
              <tr>
                <td colSpan={4} className="py-6 text-center text-gray-500">No jobs found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
