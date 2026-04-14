'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import Link from 'next/link';

export default function Signup() {
  const [activeTab, setActiveTab] = useState<'Physician' | 'Recruiter'>('Physician');
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', phoneNumber: '', profession: '', experience: '', description: ''
  });
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, role: activeTab }),
      });
      const data = await res.json();
      
      if (res.ok) {
        toast.success(data.message || 'Signed up successfully');
        router.push('/login');
      } else {
        toast.error(data.message || 'Signup failed');
      }
    } catch {
      toast.error('An unexpected error occurred');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-[#E1EBF4] py-12 px-4 sm:px-6 lg:px-8 flex justify-center">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center text-[#4E5B73] mb-6">Create an Account</h1>
        
        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-8">
          <button
            className={`flex-1 py-3 font-semibold text-lg transition-colors ${activeTab === 'Physician' ? 'text-[#42B5EF] border-b-2 border-[#42B5EF]' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('Physician')}
          >
            I am a Physician
          </button>
          <button
            className={`flex-1 py-3 font-semibold text-lg transition-colors ${activeTab === 'Recruiter' ? 'text-[#F37021] border-b-2 border-[#F37021]' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('Recruiter')}
          >
            I am a Recruiter
          </button>
        </div>

        <form onSubmit={handleSignup} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input required type="text" name="name" value={formData.name} onChange={handleChange} className="mt-1 w-full px-4 py-2 bg-gray-50 border rounded-lg" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <input required type="email" name="email" value={formData.email} onChange={handleChange} className="mt-1 w-full px-4 py-2 bg-gray-50 border rounded-lg" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input required type="password" name="password" value={formData.password} onChange={handleChange} className="mt-1 w-full px-4 py-2 bg-gray-50 border rounded-lg" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
            <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="mt-1 w-full px-4 py-2 bg-gray-50 border rounded-lg" />
          </div>
          {activeTab === 'Physician' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700">Profession / Specialty</label>
                <input required type="text" name="profession" value={formData.profession} onChange={handleChange} className="mt-1 w-full px-4 py-2 bg-gray-50 border rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Experience (Years)</label>
                <input required type="text" name="experience" value={formData.experience} onChange={handleChange} className="mt-1 w-full px-4 py-2 bg-gray-50 border rounded-lg" />
              </div>
            </>
          )}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Bio / Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows={3} className="mt-1 w-full px-4 py-2 bg-gray-50 border rounded-lg" />
          </div>

          <div className="md:col-span-2 mt-4">
            <button
              type="submit"
              className="w-full bg-[#4E5B73] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#3b4456] transition-colors"
            >
              Register as {activeTab}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link href="/login" className="text-[#42B5EF] font-semibold hover:underline">
            Login here
          </Link>
        </div>
      </div>
    </div>
  );
}
