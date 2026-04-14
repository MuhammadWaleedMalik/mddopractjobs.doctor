'use client';

import Link from 'next/link';
import { Briefcase, CheckCircle, BarChart3, Users } from 'lucide-react';

export default function RecruitersPage() {
  const newEmployers = [
    'Grand Island Clinic',
    'Soare Neonatal',
    'Caduceus Medical Recruitment LLC',
    'CenterLight Health System',
    'Integrated Dermatology',
    'Denali OB-GYN Clinic',
    'Women\'s Health Consultants',
    'Mercy Health',
    'Ascension Medical Group'
  ];

  const features = [
    { title: 'Access Top Talent', icon: Users, text: 'Reach thousands of active, qualified physicians looking for their next major career step.'},
    { title: 'Streamlined Management', icon: Briefcase, text: 'Post jobs quickly, track applications intuitively, and manage candidates in a unified dashboard.'},
    { title: 'Insightful Analytics', icon: BarChart3, text: 'Understand how your job posts are performing and what candidates are searching for.'},
    { title: 'Brand Visibility', icon: CheckCircle, text: 'Enhance your organization\'s recruiting brand with a highly visible company profile.'},
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Hero */}
      <div 
        className="py-24 text-white text-center relative"
        style={{
          backgroundImage: 'linear-gradient(rgba(78, 91, 115, 0.9), rgba(78, 91, 115, 0.9)), url(https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1600)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="relative max-w-5xl mx-auto px-4">
          <Link href="/" className="inline-block text-[#42B5EF] hover:underline font-semibold mb-8 transition">
            &larr; Back to Home
          </Link>
          <h1 className="text-5xl font-bold mb-6">Empower Your Healthcare Recruiting</h1>
          <p className="text-xl text-gray-200 mb-10 max-w-3xl mx-auto leading-relaxed">
            PracticeLink connects your highly-reputed healthcare organization with the most dedicated and specialized physicians across the country.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/login" className="bg-[#F37021] text-white py-4 px-10 rounded-lg text-lg font-bold hover:bg-[#D55F18] transition shadow-lg">
              Recruiter Login
            </Link>
            <Link href="/signup" className="bg-[#42B5EF] text-white py-4 px-10 rounded-lg text-lg font-bold hover:bg-[#209BD9] transition shadow-lg">
              Create an Account
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center text-[#4E5B73] mb-12">Why the Best Organizations Recruit with Us</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
           {features.map((f, i) => {
             const Icon = f.icon;
             return (
               <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                 <div className="w-16 h-16 bg-[#F6F9FC] border border-blue-100 rounded-full flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-[#F37021]" />
                 </div>
                 <h3 className="text-xl font-bold text-gray-800 mb-3">{f.title}</h3>
                 <p className="text-gray-500">{f.text}</p>
               </div>
             )
           })}
        </div>
      </div>

      {/* Featured Employers Section matching the Main Page aesthetic */}
      <div className="bg-white py-16 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-[#4E5B73]">Join These Featured Employers</h2>
          <div className="flex flex-col lg:flex-row gap-12 items-start justify-center">
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 flex-1">
               {[1,2,3,4,5,6].map((i) => (
                 <div key={i} className="bg-gray-50 p-8 rounded-xl border border-gray-100 flex items-center justify-center h-40 hover:shadow-md transition">
                   <div className="text-gray-400 font-bold flex flex-col items-center">
                      <Briefcase className="w-10 h-10 mb-2 opacity-50" />
                      Hospital Logo {i}
                   </div>
                 </div>
               ))}
            </div>

            <div className="lg:w-80 w-full bg-[#F6F9FC] p-8 rounded-xl border border-blue-100 shadow-sm">
              <h3 className="text-xl font-bold text-[#4E5B73] border-b border-gray-200 pb-3 mb-4">Latest to Join Network</h3>
              <ul className="space-y-3 mb-8">
                {newEmployers.map((employer) => (
                  <li key={employer} className="text-sm font-medium text-gray-600 hover:text-[#42B5EF] cursor-pointer flex items-center before:content-[''] before:w-1.5 before:h-1.5 before:bg-[#F37021] before:rounded-full before:mr-3">
                    {employer}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className="block text-center w-full text-white py-3 rounded hover:opacity-90 font-bold"
                style={{ backgroundColor: '#F37021' }}
              >
                Join Them Today
              </Link>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
