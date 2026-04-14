'use client';

import Link from 'next/link';
import { UploadCloud, FileText, CheckCircle, Plus, Eye, Share2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function CVManagerPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-[#4E5B73] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
          <div className="max-w-2xl">
            <Link href="/" className="inline-block text-white/80 hover:text-white hover:underline font-semibold mb-6 transition">
              &larr; Back to Home
            </Link>
            <h1 className="text-4xl font-bold mb-4">PracticeLink CV Manager</h1>
            <p className="text-xl text-gray-300">
              The easiest way for physicians to build, manage, and distribute a professional curriculum vitae directly to top recruiters.
            </p>
          </div>
          {!user && (
             <div className="mt-8 md:mt-0">
               <Link href="/signup" className="bg-[#F37021] hover:bg-[#D55F18] text-white py-4 px-8 rounded-xl font-bold text-lg transition shadow-lg inline-block">
                 Create Your Free CV
               </Link>
               <p className="text-sm mt-3 text-gray-400 text-center">Already have one? <Link href="/login" className="text-[#42B5EF] hover:underline">Log in</Link></p>
             </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-10">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:-translate-y-1 transition transform duration-300">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <UploadCloud className="w-8 h-8 text-[#42B5EF]" />
            </div>
            <h3 className="text-xl font-bold text-[#4E5B73] mb-3">Upload Existing CV</h3>
            <p className="text-gray-600">Have a Word or PDF file? Upload it instantly and our system will parse your details.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:-translate-y-1 transition transform duration-300">
            <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <FileText className="w-8 h-8 text-[#F37021]" />
            </div>
            <h3 className="text-xl font-bold text-[#4E5B73] mb-3">Build from Scratch</h3>
            <p className="text-gray-600">Use our professional, physician-approved templates to construct a CV that stands out.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:-translate-y-1 transition transform duration-300">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Share2 className="w-8 h-8 text-[#34D399]" />
            </div>
            <h3 className="text-xl font-bold text-[#4E5B73] mb-3">Track & Share</h3>
            <p className="text-gray-600">Quickly attach your CV when applying to jobs on PracticeLink, or share it securely via link.</p>
          </div>
        </div>

        {user && user.role === 'Physician' && (
          <div className="bg-white p-8 rounded-2xl shadow border border-gray-200">
            <div className="flex justify-between items-center mb-6">
               <h2 className="text-2xl font-bold text-gray-800">My CVs</h2>
               <button className="bg-[#42B5EF] text-white px-4 py-2 rounded-lg font-semibold flex items-center hover:bg-[#209BD9] transition">
                 <Plus className="w-4 h-4 mr-2"/> Create New
               </button>
            </div>
            
            <div className="border rounded-xl p-4 flex items-center justify-between hover:bg-gray-50 transition cursor-pointer">
              <div className="flex items-center gap-4">
                 <div className="bg-[#F37021] p-3 rounded-lg text-white font-bold">PDF</div>
                 <div>
                   <h4 className="font-bold text-gray-700">Primary_Physician_CV_2026.pdf</h4>
                   <p className="text-sm text-gray-500">Updated 2 days ago</p>
                 </div>
              </div>
              <div className="flex gap-2">
                 <button className="p-2 text-gray-500 hover:text-[#42B5EF] hover:bg-blue-50 rounded"><Eye className="w-5 h-5"/></button>
                 <button className="p-2 text-gray-500 hover:text-green-500 hover:bg-green-50 rounded"><CheckCircle className="w-5 h-5"/></button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
