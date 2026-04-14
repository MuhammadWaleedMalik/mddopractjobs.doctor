'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

export default function RecruiterApplications() {
  const [applications, setApplications] = useState<any[]>([]);

  const fetchApplications = async () => {
    const res = await fetch('/api/applications');
    const data = await res.json();
    if (res.ok) setApplications(data.applications || []);
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const updateStatus = async (applicationId: string, status: string) => {
    try {
      const res = await fetch('/api/applications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ applicationId, status }),
      });
      if (res.ok) {
        toast.success(`Application marked as ${status}`);
        fetchApplications();
      } else {
        toast.error('Failed to update application');
      }
    } catch (error) {
      toast.error('Error updating application');
    }
  };

  return (
    <DashboardLayout roleTitle="Recruiter">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Review Applications</h1>
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
              <th className="py-3 px-6">Physician</th>
              <th className="py-3 px-6">Job Applied For</th>
              <th className="py-3 px-6">Status</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-sm font-light">
            {applications.map((app) => (
              <tr key={app._id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-6">
                  <div className="font-semibold">{app.physicianId?.name}</div>
                  <div className="text-xs text-gray-500">{app.physicianId?.email}</div>
                  <div className="text-xs text-blue-500">{app.physicianId?.profession}</div>
                </td>
                <td className="py-3 px-6 font-semibold">{app.jobId?.jobName}</td>
                <td className="py-3 px-6">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    app.status === 'Accepted' ? 'bg-green-100 text-green-700' :
                    app.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {app.status}
                  </span>
                </td>
                <td className="py-3 px-6 text-center space-x-2">
                  {app.status === 'Pending' && (
                    <>
                      <button onClick={() => updateStatus(app._id, 'Accepted')} className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition">Accept</button>
                      <button onClick={() => updateStatus(app._id, 'Rejected')} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition">Reject</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
            {applications.length === 0 && (
              <tr>
                <td colSpan={4} className="py-6 text-center text-gray-500">No applications received yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
