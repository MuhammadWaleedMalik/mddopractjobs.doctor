'use client';

import Link from 'next/link';
import { MapPin, Calendar, Users, ChevronRight } from 'lucide-react';

export default function CareerFairsPage() {
  const events = [
    { title: 'Northeast Virtual Physician Career Fair', date: 'April 20, 2026', type: 'Virtual', focus: 'All Specialties' },
    { title: 'PracticeLink Live! Chicago', date: 'May 05, 2026', type: 'In-Person', location: 'Chicago, IL', focus: 'Primary Care' },
    { title: 'West Coast Surgery & Orthopedics Fair', date: 'June 12, 2026', type: 'Virtual', focus: 'Surgery, Orthopedics' },
    { title: 'PracticeLink Live! Dallas', date: 'July 22, 2026', type: 'In-Person', location: 'Dallas, TX', focus: 'Internal Medicine, Pediatrics' },
    { title: 'Southeast Regional Healthcare Summit', date: 'August 14, 2026', type: 'In-Person', location: 'Atlanta, GA', focus: 'All Specialties' },
    { title: 'National Telemedicine & Locum Tenens Expo', date: 'September 09, 2026', type: 'Virtual', focus: 'Locum Tenens, Telehealth' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Hero Section */}
      <div 
        className="py-24 text-white text-center relative overflow-hidden"
        style={{ backgroundImage: 'linear-gradient(135deg, #42B5EF 0%, #5BC0EB 100%)' }}
      >
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="relative max-w-4xl mx-auto px-4">
          <Link href="/" className="inline-block text-white/80 hover:text-white hover:underline font-semibold mb-8 transition">
            &larr; Back to Home
          </Link>
          <h1 className="text-5xl font-bold mb-6">Upcoming Career Fairs</h1>
          <p className="text-xl mb-8 leading-relaxed text-blue-50">
            Connect with leading physician employers and discover resources to advance your medical career at an upcoming Virtual Career Fair or Specialty Conference.
          </p>
        </div>
      </div>

      {/* Events List */}
      <div className="max-w-6xl mx-auto px-4 -mt-10 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
            <h2 className="text-2xl font-bold text-[#4E5B73]">2026 Schedule</h2>
            <div className="flex gap-4">
              <span className="flex items-center text-sm font-semibold text-gray-500"><div className="w-3 h-3 rounded-full bg-[#42B5EF] mr-2"></div>Virtual</span>
              <span className="flex items-center text-sm font-semibold text-gray-500"><div className="w-3 h-3 rounded-full bg-[#F37021] mr-2"></div>In-Person</span>
            </div>
          </div>

          <div className="space-y-6">
            {events.map((event, i) => (
              <div key={i} className="flex flex-col md:flex-row items-center justify-between p-6 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-md transition-all group">
                <div className="flex-1 w-full flex flex-col md:flex-row items-start md:items-center gap-6">
                  <div className="w-32 text-center md:text-left">
                    <span className="block text-sm text-gray-500 uppercase font-bold tracking-wider mb-1">Date</span>
                    <span className="font-semibold text-[#4E5B73]">{event.date}</span>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-[#42B5EF] mb-2 group-hover:text-[#209BD9] transition-colors">{event.title}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center">
                        <Users className="w-4 h-4 mr-1 text-gray-400" />
                        {event.focus}
                      </span>
                      {event.location && (
                        <span className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1 text-gray-400" />
                          {event.location}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-6 md:mt-0 flex items-center justify-between md:justify-end w-full md:w-auto gap-4">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                    event.type === 'Virtual' ? 'bg-blue-100 text-[#42B5EF]' : 'bg-orange-100 text-[#F37021]'
                  }`}>
                    {event.type}
                  </span>
                  <button className="bg-[#4E5B73] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#3b4558] transition flex items-center">
                    Register <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-500 mb-4">Are you a recruiter looking to exhibit?</p>
            <button className="text-[#F37021] font-bold hover:underline">View Exhibitor Information</button>
          </div>
        </div>
      </div>
    </div>
  );
}
