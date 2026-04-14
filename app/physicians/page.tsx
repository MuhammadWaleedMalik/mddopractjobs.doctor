'use client';

import { useEffect, useState } from 'react';
import { User as UserIcon, LogIn, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function PhysiciansPage() {
  const [physicians, setPhysicians] = useState<any[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    // We could make an API route to fetch active physicians
    // Let's reuse /api/admin/users for now, but really this should be a public/protected route
    // Since we don't have a specific public route for fetching users, we'll just show mock logic or generic promo.
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Navigation back */}
        <div className="mb-6">
          <Link href="/" className="text-[#42B5EF] hover:underline flex items-center gap-2 font-semibold">
            &larr; Back to Home
          </Link>
        </div>

        <div className="bg-[#4E5B73] text-white p-12 rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between mb-16">
          <div className="max-w-xl">
            <h1 className="text-4xl font-bold mb-4">Physician Profiles</h1>
            <p className="text-lg text-gray-300">
              Browse world-class healthcare professionals. 
            </p>
          </div>
          <div className="mt-8 md:mt-0 p-6 bg-white/10 rounded-xl backdrop-blur-sm">
             <UserIcon className="w-24 h-24 text-[#42B5EF]" />
          </div>
        </div>

        {/* This would be populated by actual physicians in a full app */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1,2,3,4,5,6].map((i) => (
             <div key={i} className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition">
               <div className="flex items-center gap-4 mb-4">
                 <div className="w-16 h-16 bg-[#E1EBF4] rounded-full flex items-center justify-center">
                    <UserIcon className="w-8 h-8 text-[#42B5EF]" />
                 </div>
                 <div>
                   <h3 className="font-bold text-lg text-[#4E5B73]">Dr. Sample Physician {i}</h3>
                   <span className="text-sm text-[#F37021] font-semibold">Cardiology</span>
                 </div>
               </div>
               <p className="text-gray-600 text-sm mb-4">Experienced physician with a strong background in providing comprehensive patient care. Board-certified with 10+ years of practice.</p>
               <button className="text-[#42B5EF] font-semibold flex items-center hover:underline">
                 View Profile <ChevronRight className="w-4 h-4 ml-1" />
               </button>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
}
