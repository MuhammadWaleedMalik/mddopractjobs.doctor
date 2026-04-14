'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/context/AuthContext';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function PhysicianDashboard() {
  const { user } = useAuth();
  const [appsCount, setAppsCount] = useState(0);

  useEffect(() => {
    const fetchApps = async () => {
      const res = await fetch('/api/applications');
      const data = await res.json();
      if (res.ok) setAppsCount(data.applications?.length || 0);
    };
    fetchApps();
  }, []);

  return (
    <DashboardLayout roleTitle="Physician">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center">
          <span className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Jobs Applied</span>
          <span className="text-5xl font-bold text-[#42B5EF] mt-2">{appsCount}</span>
        </div>
      </div>
      <div className="bg-[#E1EBF4] p-6 rounded-xl border border-[#42B5EF] flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-[#4E5B73]">Ready for your next role?</h2>
          <p className="text-gray-600 mt-1">Browse and apply to the latest healthcare opportunities.</p>
        </div>
        <Link href="/job-search" className="bg-[#F37021] hover:bg-[#D55F18] text-white py-3 px-6 rounded-lg font-semibold transition">
          Find Jobs
        </Link>
      </div>
    </DashboardLayout>
  );
}
