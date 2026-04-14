'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';
import { Search, MapPin, Briefcase, Building } from 'lucide-react';
import Link from 'next/link';

export default function JobSearch() {
  const [jobs, setJobs] = useState<any[]>([]);
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchJobs = async () => {
      const res = await fetch('/api/jobs');
      const data = await res.json();
      if (res.ok) setJobs(data.jobs || []);
    };
    fetchJobs();
  }, []);

  const handleApply = async (jobId: string) => {
    if (!user) {
      toast.error('Please log in as a Physician to apply');
      return;
    }
    if (user.role !== 'Physician') {
      toast.error('Only Physicians can apply for jobs');
      return;
    }

    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobId }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success('Successfully applied for the job!');
      } else {
        toast.error(data.message || 'Failed to apply');
      }
    } catch {
      toast.error('An unexpected error occurred');
    }
  };

  const filteredJobs = jobs.filter((job) => 
    job.jobName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    job.companyName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F6F9FC] py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Navigation back */}
        <div className="mb-6">
          <Link href="/" className="text-[#42B5EF] hover:underline flex items-center gap-2 font-semibold">
            &larr; Back to Home
          </Link>
        </div>

        {/* Header & Search */}
        <div className="mb-12 text-center bg-[#4E5B73] text-white py-12 rounded-xl shadow-lg">
          <h1 className="text-4xl font-bold mb-4">Find Your Next Healthcare Opportunity</h1>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">Browse through hundreds of approved jobs posted by top healthcare facilities.</p>
          <div className="flex max-w-2xl mx-auto items-center bg-white rounded-full px-4 py-2 text-gray-800">
            <Search className="w-5 h-5 text-gray-500 mr-2" />
            <input 
              type="text" 
              placeholder="Search by job title or company..."
              className="flex-1 bg-transparent outline-none py-2"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Job List */}
        <div className="space-y-6">
          {filteredJobs.length === 0 ? (
            <div className="text-center py-12 text-gray-500 bg-white rounded-xl shadow-sm">
              <Briefcase className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p className="text-lg">No jobs found matching your criteria.</p>
            </div>
          ) : (
            filteredJobs.map((job) => (
              <div key={job._id} className="bg-white p-6 rounded-xl shadow-md border left-border-accent hover:border-[#42B5EF] transition-all flex flex-col md:flex-row justify-between items-start md:items-center">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-[#4E5B73] mb-2">{job.jobName}</h2>
                  <div className="flex flex-wrap items-center text-sm text-gray-600 gap-4 mb-3">
                    <span className="flex items-center gap-1"><Building className="w-4 h-4" /> {job.companyName}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Nationwide</span>
                  </div>
                  <p className="text-gray-700 mt-2 line-clamp-2">{job.description}</p>
                  <div className="flex gap-2 mt-4 text-xs font-semibold">
                    <span className="bg-[#E1EBF4] text-[#42B5EF] px-3 py-1 rounded-full">{job.workingHours}</span>
                    <span className="bg-[#FFF4E5] text-[#F37021] px-3 py-1 rounded-full">{job.salaryDescription}</span>
                  </div>
                </div>
                <div className="mt-6 md:mt-0 flex flex-col gap-3 min-w-[150px]">
                  <button 
                    onClick={() => handleApply(job._id)} 
                    className="bg-[#F37021] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#D55F18] transition text-center"
                  >
                    Apply Now
                  </button>
                  <span className="text-xs text-center text-gray-400">Posted {new Date(job.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
