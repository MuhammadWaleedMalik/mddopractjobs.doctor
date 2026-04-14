'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/context/AuthContext';
import { useEffect, useState } from 'react';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ users: 0, jobs: 0 });

  useEffect(() => {
    // In a real scenario, fetch real stats. For now, just placeholder or light fetch
    const fetchStats = async () => {
      const [uRes, jRes] = await Promise.all([
        fetch('/api/admin/users'),
        fetch('/api/admin/jobs')
      ]);
      const uData = await uRes.json();
      const jData = await jRes.json();
      setStats({
        users: uData.users?.length || 0,
        jobs: jData.jobs?.length || 0,
      });
    };
    fetchStats();
  }, []);

  return (
    <DashboardLayout roleTitle="Admin">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center">
          <span className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Total Users</span>
          <span className="text-5xl font-bold text-[#42B5EF] mt-2">{stats.users}</span>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center">
          <span className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Total Jobs Posted</span>
          <span className="text-5xl font-bold text-[#F37021] mt-2">{stats.jobs}</span>
        </div>
      </div>
    </DashboardLayout>
  );
}
