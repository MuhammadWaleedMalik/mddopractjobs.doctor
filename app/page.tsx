'use client';

import { useState, useEffect } from 'react';
import { Search, ChevronDown, MapPin, Briefcase, Stethoscope } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import Image from 'next/image';

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const specialties = [
    'Administration', 'Allergy', 'Anesthesiology', 'Cardiology', 'Dermatology',
    'Emergency Medicine', 'Endocrinology', 'Family Medicine', 'Gastroenterology',
    'General Surgery', 'Geriatric Medicine', 'Hematology & Oncology', 'Hospitalist',
    'Infectious Disease', 'Internal Medicine', 'Med-Peds', 'Neonatology',
    'Nephrology', 'Neurological Surgery', 'Neurology', 'Obstetrics & Gynecology',
    'Occupational Medicine', 'Oncology', 'Ophthalmology', 'Orthopedic Surgery',
    'Otolaryngology', 'Pain Medicine', 'Pathology', 'Pediatrics',
    'Physical Medicine & Rehab', 'Plastic Surgery', 'Psychiatry', 'Pulmonary Disease',
    'Radiation Oncology', 'Radiology', 'Rheumatology', 'Trauma Surgery',
    'Urology', 'Vascular Surgery'
  ];

  const states = [
    'Alaska', 'Alabama', 'Arkansas', 'American Samoa', 'Arizona', 'California',
    'Colorado', 'Connecticut', 'District of Columbia', 'Delaware', 'Florida',
    'Georgia', 'Guam', 'Hawaii', 'Iowa', 'Idaho', 'Illinois', 'Indiana',
    'Kansas', 'Kentucky', 'Louisiana', 'Massachusetts', 'Maryland', 'Maine',
    'Michigan', 'Minnesota', 'Missouri', 'Northern Mariana Islands', 'Mississippi',
    'Montana', 'North Carolina', 'North Dakota', 'Nebraska', 'New Hampshire',
    'New Jersey', 'New Mexico', 'Nevada', 'New York', 'Ohio', 'Oklahoma',
    'Oregon', 'Pennsylvania', 'Puerto Rico', 'Rhode Island', 'South Carolina',
    'South Dakota', 'Tennessee', 'Texas', 'U.S. Minor Outlying Islands',
    'Utah', 'Vermont', 'Virgin Islands of the U.S.', 'Washington', 'Wisconsin',
    'West Virginia', 'Wyoming', 'Alberta', 'British Columbia', 'Manitoba',
    'New Brunswick', 'Newfoundland and Labrador', 'Nova Scotia',
    'Northwest Territories', 'Nunavut', 'Ontario', 'Prince Edward Island',
    'Quebec', 'Saskatchewan', 'Yukon'
  ];

  const resources = [
    {
      title: 'Meet Dr. Olga Pudovka Gross, First Practice Fund recipient',
      category: 'FIRST PRACTICE',
      categoryColor: '#42B5EF',
      author: 'PracticeLink',
      date: 'February 26, 2026',
      image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Read about the interesting journey of Dr. Olga Pudovka Gross, recipient of the Fall 2025 First Practice Fund scholarship.'
    },
    {
      title: 'What physicians need to know about relocating with pets to Alaska, Hawaii and US territories',
      category: 'RELOCATION',
      categoryColor: '#42B5EF',
      author: 'Georgia Scott',
      date: 'February 19, 2026',
      image: 'https://images.pexels.com/photos/4491459/pexels-photo-4491459.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'What physicians need to know about relocating with pets to Alaska, Hawaii or U.S. territories.'
    },
    {
      title: 'Physician relocations with pets',
      category: 'RELOCATION',
      categoryColor: '#42B5EF',
      author: 'Georgia Scott',
      date: 'February 19, 2026',
      image: 'https://images.pexels.com/photos/4490129/pexels-photo-4490129.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Navigate physician relocations with pets—housing rules, travel logistics and stress-free moving tips to take your pets safe during your job transition.'
    }
  ];

  const newEmployers = [
    'Grand Island Clinic',
    'Soare Neonatal',
    'Caduceus Medical Recruitment LLC',
    'CenterLight Health System',
    'Integrated Dermatology',
    'Denali OB-GYN Clinic',
    'Women\'s Health Consultants'
  ];

  return (
    <div className="min-h-screen">
      {/* Top Bar */}
      <div className="bg-[#4E5B73] text-white py-2 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex justify-end items-center gap-4">
          <span>1-800-776-8383</span>
          <span>|</span>
          <Link href="/contact" className="hover:text-gray-300">Contact</Link>
          <span>|</span>
          {!user ? (
            <>
              <Link href="/login" className="hover:text-gray-300">Sign In</Link>
              <span>|</span>
              <Link href="/signup" className="hover:text-gray-300">Sign Up</Link>
            </>
          ) : (
            <>
              <Link href={`/dashboard/${user.role.toLowerCase()}`} className="hover:text-gray-300">
                Dashboard ({user.role})
              </Link>
              <span>|</span>
              <button onClick={logout} className="hover:text-gray-300">Logout</button>
            </>
          )}
        </div>
      </div>

      {/* Sticky Header */}
      <div
        className={`${
          isScrolled ? 'fixed top-0 left-0 right-0 z-50 shadow-md' : ''
        } bg-[#E1EBF4] transition-all duration-300`}
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Stethoscope className="w-8 h-8 text-[#42B5EF]" />
              <span className="text-2xl font-bold">
                Practice<span className="text-[#42B5EF]">Link</span>
              </span>
            </div>
            <nav className="flex items-center gap-6 text-sm font-semibold">
              <Link href="/job-search" className="hover:text-[#F37021] transition-colors">JOB SEARCH</Link>
              <Link href="/career-fairs" className="hover:text-[#F37021] transition-colors">CAREER FAIRS</Link>
              <Link href="/magazine" className="hover:text-[#F37021] transition-colors">MAGAZINE</Link>
              <Link href="/cv-manager" className="hover:text-[#F37021] transition-colors">CV MANAGER</Link>
              <Link href="/resource-center" className="hover:text-[#F37021] transition-colors">RESOURCE CENTER</Link>
            </nav>
            <div className="flex gap-2 text-sm">
              <Link href="/physicians" className="hover:text-[#F37021]">PHYSICIANS</Link>
              <span>|</span>
              <Link href="/recruiters" className="hover:text-[#F37021]">RECRUITERS</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div
        className="relative text-white py-32"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=1600)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/80 to-blue-600/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Physician | Surgeon | Provider</h1>
          <h2 className="text-4xl mb-8">Job Search & Career Center</h2>
        </div>
      </div>

      {/* Search Section */}
      <div className="bg-white py-8 shadow-md">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-2xl font-semibold mb-6">Search Physician & Healthcare Jobs</h3>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <Select>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Profession" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="physician">Physician</SelectItem>
                  <SelectItem value="surgeon">Surgeon</SelectItem>
                  <SelectItem value="provider">Provider</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1">
              <Select>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Specialty" />
                </SelectTrigger>
                <SelectContent>
                  {specialties.slice(0, 10).map(specialty => (
                    <SelectItem key={specialty} value={specialty.toLowerCase()}>
                      {specialty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1">
              <Input placeholder="Location" className="w-full" />
            </div>
            <Button
              className="px-8 text-white hover:opacity-90"
              style={{ backgroundColor: '#F37021' }}
            >
              SEARCH JOBS
            </Button>
          </div>
        </div>
      </div>

      {/* Physician Jobs by Specialty */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Physician Jobs by Specialty</h2>
            <Button
              className="text-white hover:opacity-90"
              style={{ backgroundColor: '#F37021' }}
            >
              VIEW ALL PROFESSIONS & SPECIALTIES
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {specialties.map((specialty) => (
              <a
                key={specialty}
                href="#"
                className="text-sm hover:text-[#F37021] transition-colors"
              >
                {specialty}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Employers Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Employers</h2>
          <div className="flex gap-12 mb-12">
            <div className="flex-1">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-lg shadow-sm flex items-center justify-center h-32">
                  <Briefcase className="w-16 h-16 text-gray-300" />
                </div>
                <div className="bg-white p-8 rounded-lg shadow-sm flex items-center justify-center h-32">
                  <Briefcase className="w-16 h-16 text-gray-300" />
                </div>
                <div className="bg-white p-8 rounded-lg shadow-sm flex items-center justify-center h-32">
                  <Briefcase className="w-16 h-16 text-gray-300" />
                </div>
                <div className="bg-white p-8 rounded-lg shadow-sm flex items-center justify-center h-32">
                  <Briefcase className="w-16 h-16 text-gray-300" />
                </div>
                <div className="bg-white p-8 rounded-lg shadow-sm flex items-center justify-center h-32">
                  <Briefcase className="w-16 h-16 text-gray-300" />
                </div>
                <div className="bg-white p-8 rounded-lg shadow-sm flex items-center justify-center h-32">
                  <Briefcase className="w-16 h-16 text-gray-300" />
                </div>
              </div>
            </div>
            <div className="w-72">
              <h3 className="text-xl font-semibold mb-4">New Employers</h3>
              <ul className="space-y-2 mb-6">
                {newEmployers.map((employer) => (
                  <li key={employer} className="text-sm hover:text-[#F37021] cursor-pointer">
                    {employer}
                  </li>
                ))}
              </ul>
              <Button
                className="w-full text-white hover:opacity-90"
                style={{ backgroundColor: '#F37021' }}
              >
                VIEW ALL EMPLOYERS BY STATE
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Events Section */}
      <div
        className="py-20 text-white text-center"
        style={{
          backgroundImage: 'linear-gradient(135deg, #42B5EF 0%, #5BC0EB 100%)'
        }}
      >
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">Upcoming Events</h2>
          <p className="text-lg mb-8">
            Connect with physician employers and receive resources to advance your medical career at an upcoming Virtual Career Fair or Specialty Conference
          </p>
          <Button
            className="text-white hover:opacity-90 px-8"
            style={{ backgroundColor: '#B74500' }}
          >
            VIEW ALL EVENTS
          </Button>
        </div>
      </div>

      {/* Jobs by State Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            PracticeLink Jobs by State, Territory, & Province
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {states.map((state) => (
              <a
                key={state}
                href="#"
                className="text-sm hover:text-[#F37021] transition-colors"
              >
                {state}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Elevate Your Career Section */}
      <div className="py-16" style={{ backgroundColor: '#F6F9FC' }}>
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Elevate Your Career With Exclusive Resources
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {resources.map((resource, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="relative h-48">
                  <Image
                    src={resource.image}
                    alt={resource.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <span
                    className="inline-block px-3 py-1 rounded-full text-white text-xs font-bold mb-3"
                    style={{ backgroundColor: resource.categoryColor }}
                  >
                    {resource.category}
                  </span>
                  <h3 className="text-xl font-semibold mb-3 hover:text-[#F37021] cursor-pointer">
                    {resource.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    By {resource.author} | {resource.date}
                  </p>
                  <p className="text-sm text-gray-700">{resource.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-white py-12" style={{ backgroundColor: '#545C64' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">Physicians</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-[#42B5EF]">Job Search</a></li>
                <li><a href="#" className="hover:text-[#42B5EF]">Career Fairs</a></li>
                <li><a href="#" className="hover:text-[#42B5EF]">Resources</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Recruiters</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-[#42B5EF]">Post Jobs</a></li>
                <li><a href="#" className="hover:text-[#42B5EF]">Employer Profiles</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-[#42B5EF]">Articles</a></li>
                <li><a href="#" className="hover:text-[#42B5EF]">Guides</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">About</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-[#42B5EF]">Contact</a></li>
                <li><a href="#" className="hover:text-[#42B5EF]">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-[#42B5EF]">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-600 pt-8 text-center text-sm">
            <p>
              1994-2026 All Rights Reserved | PracticeLink & Web-CV are registered trademarks of PracticeLink, Ltd. | 415 2nd Avenue, Hinton, WY 25951 | (800) 776-8383
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
