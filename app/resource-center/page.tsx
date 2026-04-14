'use client';

import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, TrendingUp, Shield, Video } from 'lucide-react';

export default function ResourceCenterPage() {
  const resources = [
    { title: 'State Licensing Guide', icon: Shield, desc: 'A comprehensive state-by-state guide to medical licensing requirements and timelines.' },
    { title: 'Compensation Trends 2026', icon: TrendingUp, desc: 'Data-driven insights into physician compensation, sign-on bonuses, and benefits packages by specialty.' },
    { title: 'Interview Masterclass', icon: Video, desc: 'Video seminars on how to ace your virtual or on-site physician job interviews.' },
    { title: 'Contract Review Checklist', icon: BookOpen, desc: 'Essential 10-point checklist for reviewing any healthcare employment contract.' },
  ];

  const states = [
    'Alaska', 'Alabama', 'Arkansas', 'Arizona', 'California', 'Colorado', 'Connecticut', 'District of Columbia', 'Delaware', 'Florida',
    'Georgia', 'Hawaii', 'Iowa', 'Idaho', 'Illinois', 'Indiana', 'Kansas', 'Kentucky', 'Louisiana', 'Massachusetts', 'Maryland', 'Maine',
    'Michigan', 'Minnesota', 'Missouri', 'Mississippi', 'Montana', 'North Carolina', 'North Dakota', 'Nebraska', 'New Hampshire', 'New Jersey'
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-[#4E5B73] text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <Link href="/" className="inline-block text-[#42B5EF] hover:underline font-semibold mb-6 transition">
            &larr; Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Physician Resource Center</h1>
          <p className="text-xl text-gray-300">
            Empowering your medical career with tools, data, and guides tailored for today's healthcare environment.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 mb-20">
           <div className="flex flex-col justify-center">
             <h2 className="text-3xl font-bold text-[#4E5B73] mb-6">Featured Collections</h2>
             <div className="space-y-6">
                {resources.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex flex-start gap-4 p-4 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition cursor-pointer">
                       <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-6 h-6 text-[#42B5EF]" />
                       </div>
                       <div>
                         <h3 className="text-xl font-bold text-gray-800 mb-1">{item.title}</h3>
                         <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                       </div>
                    </div>
                  )
                })}
             </div>
           </div>
           
           <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
             <Image 
                src="https://images.pexels.com/photos/8460157/pexels-photo-8460157.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Medical Professionals collaborating"
                fill
                className="object-cover"
             />
           </div>
        </div>

        {/* Explore By State Data Panel */}
        <div className="bg-gray-50 p-10 rounded-2xl border border-gray-200">
           <div className="text-center mb-10">
             <h2 className="text-3xl font-bold text-[#4E5B73] mb-4">Explore Local Data</h2>
             <p className="text-gray-600 max-w-2xl mx-auto">Click on a state to access specific demographic data, local healthcare regulations, and market demand for various medical specialties.</p>
           </div>
           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
             {states.map((st) => (
                <button key={st} className="text-sm py-2 px-3 text-gray-600 hover:text-white hover:bg-[#F37021] bg-white rounded-md border border-gray-200 transition shadow-sm whitespace-nowrap overflow-hidden text-ellipsis text-center">
                  {st}
                </button>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
