'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/context/AuthContext';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';

export default function PhysicianProfile() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    profession: '',
    experience: '',
    description: '',
  });

  useEffect(() => {
    // In a real scenario, fetch the full user profile details from an API via /api/auth/me
    // Assume `user` from AuthContext has these populated
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phoneNumber: (user as any).phoneNumber || '',
        profession: (user as any).profession || '',
        experience: (user as any).experience || '',
        description: (user as any).description || '',
      });
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // Here we'd send a PATCH request to a user profile update API.
    toast.success('Profile updated successfully (Mock)');
  };

  return (
    <DashboardLayout roleTitle="Physician">
      <h1 className="text-3xl font-bold text-[#4E5B73] mb-6">My Profile</h1>
      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8 max-w-4xl">
        <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <h2 className="text-xl font-bold text-gray-800 border-b pb-2 mb-4">Personal Information</h2>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input required type="text" name="name" value={formData.name} onChange={handleChange} className="mt-1 w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-[#42B5EF]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <input required type="email" name="email" value={formData.email} onChange={handleChange} disabled className="mt-1 w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg text-gray-500 cursor-not-allowed" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
            <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="mt-1 w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-[#42B5EF]" />
          </div>

          <div className="md:col-span-2 mt-4">
            <h2 className="text-xl font-bold text-gray-800 border-b pb-2 mb-4">Professional Details</h2>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Profession / Specialty</label>
            <input type="text" name="profession" value={formData.profession} onChange={handleChange} className="mt-1 w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-[#42B5EF]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Experience (Years)</label>
            <input type="text" name="experience" value={formData.experience} onChange={handleChange} className="mt-1 w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-[#42B5EF]" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Bio / About Me</label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows={5} className="mt-1 w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-[#42B5EF]" placeholder="Tell employers about yourself..." />
          </div>

          <div className="md:col-span-2 flex justify-end mt-4">
            <button type="submit" className="bg-[#42B5EF] hover:bg-[#209BD9] text-white py-3 px-8 rounded-lg font-semibold transition shadow-md">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
