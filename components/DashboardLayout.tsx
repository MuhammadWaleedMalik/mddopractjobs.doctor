'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { LogOut, Home, Briefcase, Users, FileText, CheckCircle, LayoutDashboard } from 'lucide-react';

export default function DashboardLayout({ children, roleTitle }: { children: React.ReactNode, roleTitle: string }) {
  const { logout, user } = useAuth();

  const adminLinks = [
    { name: 'Overview', href: '/dashboard/admin', icon: LayoutDashboard },
    { name: 'Jobs', href: '/dashboard/admin/jobs', icon: Briefcase },
    { name: 'Users', href: '/dashboard/admin/users', icon: Users },
  ];

  const recruiterLinks = [
    { name: 'Overview', href: '/dashboard/recruiter', icon: LayoutDashboard },
    { name: 'Post a Job', href: '/dashboard/recruiter/post-job', icon: FileText },
    { name: 'My Jobs', href: '/dashboard/recruiter/jobs', icon: Briefcase },
    { name: 'Applications', href: '/dashboard/recruiter/applications', icon: CheckCircle },
  ];

  const physicianLinks = [
    { name: 'Overview', href: '/dashboard/physician', icon: LayoutDashboard },
    { name: 'My Applications', href: '/dashboard/physician/applications', icon: CheckCircle },
    { name: 'Profile', href: '/dashboard/physician/profile', icon: Users },
  ];

  let links = physicianLinks;
  if (roleTitle === 'Admin') links = adminLinks;
  if (roleTitle === 'Recruiter') links = recruiterLinks;

  return (
    <div className="min-h-screen flex bg-gray-50 text-gray-900">
      {/* Sidebar */}
      <aside className="w-64 bg-[#111827] text-white flex flex-col shadow-xl">
        <div className="p-6 border-b border-gray-800">
          <h2 className="text-2xl font-bold text-[#42B5EF]">{roleTitle} Dashboard</h2>
          <p className="text-sm text-gray-400 mt-2">Welcome, {user?.name}</p>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                href={link.href}
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-800 transition-colors"
              >
                <Icon className="w-5 h-5 text-gray-400" />
                <span className="font-medium">{link.name}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-gray-800 space-y-3">
          <Link
            href="/"
            className="flex items-center justify-center w-full space-x-2 py-2 px-4 rounded-lg bg-gray-800 hover:bg-gray-700 transition"
          >
            <Home className="w-4 h-4" />
            <span>Go to Home</span>
          </Link>
          <button
            onClick={logout}
            className="flex items-center justify-center w-full space-x-2 py-2 px-4 rounded-lg bg-[#F37021] hover:bg-[#D55F18] transition text-white"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 bg-white overflow-auto shadow-inner rounded-l-2xl">
        {children}
      </main>
    </div>
  );
}
