'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

export default function PhysicianApplications() {
  const [applications, setApplications] = useState<any[]>([]);

  const fetchApplications = async () => {
    const res = await fetch('/api/applications?mode=physician');
    const data = await res.json();
    if (res.ok) setApplications(data.applications || []);
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const withdrawApplication = async (applicationId: string) => {
    if (!confirm('Are you sure you want to withdraw this application?')) return;
    try {
      const res = await fetch('/api/applications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ applicationId, status: 'Deleted' }),
      });
      if (res.ok) {
        toast.success('Application withdrawn.');
        fetchApplications();
      } else {
        toast.error('Failed to withdraw application');
      }
    } catch (error) {
      toast.error('Error withdrawing application');
    }
  };

  return (
    <DashboardLayout roleTitle="Physician">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">My Applications</h1>
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
              <th className="py-3 px-6">Job Title</th>
              <th className="py-3 px-6">Applied On</th>
              <th className="py-3 px-6">Status</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-sm font-light">
            {applications.map((app) => (
              <tr key={app._id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-6 font-semibold">{app.jobId?.jobName || 'Unknown Job'}</td>
                <td className="py-3 px-6">{new Date(app.createdAt).toLocaleDateString()}</td>
                <td className="py-3 px-6">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    app.status === 'Accepted' ? 'bg-green-100 text-green-700' :
                    app.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {app.status}
                  </span>
                </td>
                <td className="py-3 px-6 text-center">
                  <button onClick={() => withdrawApplication(app._id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition">Withdraw</button>
                </td>
              </tr>
            ))}
            {applications.length === 0 && (
              <tr>
                <td colSpan={4} className="py-6 text-center text-gray-500">You haven't applied to any jobs yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
