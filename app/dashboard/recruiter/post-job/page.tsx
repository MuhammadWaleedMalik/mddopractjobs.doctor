'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export default function PostJob() {
  const [formData, setFormData] = useState({
    jobName: '', description: '', workingHours: '', salaryDescription: '', companyName: '', experienceRequired: ''
  });
  const router = useRouter();

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        toast.success('Job posted successfully! Pending admin approval.');
        router.push('/dashboard/recruiter/jobs');
      } else {
        toast.error('Failed to post job');
      }
    } catch {
      toast.error('An unexpected error occurred');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <DashboardLayout roleTitle="Recruiter">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Post a New Job</h1>
      <form onSubmit={handlePost} className="bg-white p-8 rounded-xl border border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        <div>
          <label className="block text-sm font-medium text-gray-700">Job Title</label>
          <input required type="text" name="jobName" value={formData.jobName} onChange={handleChange} className="mt-1 w-full px-4 py-2 bg-gray-50 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Company Name</label>
          <input required type="text" name="companyName" value={formData.companyName} onChange={handleChange} className="mt-1 w-full px-4 py-2 bg-gray-50 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Working Hours</label>
          <input required type="text" name="workingHours" value={formData.workingHours} onChange={handleChange} placeholder="e.g., Full-time, 40 hrs/wk" className="mt-1 w-full px-4 py-2 bg-gray-50 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Salary Description</label>
          <input required type="text" name="salaryDescription" value={formData.salaryDescription} onChange={handleChange} placeholder="e.g., $200k - $250k / year" className="mt-1 w-full px-4 py-2 bg-gray-50 border rounded-lg" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Experience Required</label>
          <input required type="text" name="experienceRequired" value={formData.experienceRequired} onChange={handleChange} placeholder="e.g., Board Certified, 5+ years" className="mt-1 w-full px-4 py-2 bg-gray-50 border rounded-lg" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Job Description</label>
          <textarea required name="description" value={formData.description} onChange={handleChange} rows={5} className="mt-1 w-full px-4 py-2 bg-gray-50 border rounded-lg"></textarea>
        </div>
        <div className="md:col-span-2 flex justify-end">
          <button type="submit" className="bg-[#F37021] text-white py-2 px-8 rounded-lg font-semibold hover:bg-[#D55F18] transition">Submit Job</button>
        </div>
      </form>
    </DashboardLayout>
  );
}
