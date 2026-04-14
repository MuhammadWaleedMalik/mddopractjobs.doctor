'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/context/AuthContext';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function RecruiterDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ jobs: 0, applications: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const [jRes, aRes] = await Promise.all([
        fetch('/api/jobs?recruiterOnly=true'),
        fetch('/api/applications')
      ]);
      const jData = await jRes.json();
      const aData = await aRes.json();
      setStats({
        jobs: jData.jobs?.length || 0,
        applications: aData.applications?.length || 0,
      });
    };
    fetchStats();
  }, []);

  return (
    <DashboardLayout roleTitle="Recruiter">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center">
          <span className="text-gray-500 text-sm font-semibold uppercase tracking-wider">My Jobs</span>
          <span className="text-5xl font-bold text-[#42B5EF] mt-2">{stats.jobs}</span>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center">
          <span className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Applications Received</span>
          <span className="text-5xl font-bold text-[#F37021] mt-2">{stats.applications}</span>
        </div>
      </div>
      <div className="bg-[#E1EBF4] p-6 rounded-xl border border-[#42B5EF] flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-[#4E5B73]">Need more specialized candidates?</h2>
          <p className="text-gray-600 mt-1">Post a new job opening right now and reach our amazing pool of Physicians.</p>
        </div>
        <Link href="/dashboard/recruiter/post-job" className="bg-[#42B5EF] hover:bg-[#209BD9] text-white py-3 px-6 rounded-lg font-semibold transition">
          Post a Job
        </Link>
      </div>
    </DashboardLayout>
  );
}
