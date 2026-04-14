'use client';
import Link from 'next/link';
import Image from 'next/image';

export default function MagazinePage() {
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
    },
    {
      title: 'Balancing Work and Life in Rural Healthcare',
      category: 'LIFESTYLE',
      categoryColor: '#F37021',
      author: 'Dr. John Miller',
      date: 'January 15, 2026',
      image: 'https://images.pexels.com/photos/4225881/pexels-photo-4225881.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Insights into the unique challenges and profound rewards of serving in rural healthcare settings.'
    },
    {
      title: 'Understanding Contract Negotiations',
      category: 'CAREER ADVICE',
      categoryColor: '#34D399',
      author: 'Legal Team',
      date: 'March 10, 2026',
      image: 'https://images.pexels.com/photos/8376269/pexels-photo-8376269.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'A comprehensive guide on what to look out for when signing your first or next physician employment contract.'
    },
    {
      title: 'The Future of Telemedicine in General Practice',
      category: 'TECHNOLOGY',
      categoryColor: '#8B5CF6',
      author: 'Tech Health Daily',
      date: 'April 05, 2026',
      image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'How telemedicine continues to evolve and integrate into standard general practice workflows post-pandemic.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F6F9FC] pb-16">
      {/* Hero Section */}
      <div 
        className="relative text-white py-24 mb-16"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/5998138/pexels-photo-5998138.jpeg?auto=compress&cs=tinysrgb&w=1600)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-[#4E5B73]/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <Link href="/" className="text-[#42B5EF] hover:underline flex items-center justify-center gap-2 font-semibold mb-6">
            &larr; Back to Home
          </Link>
          <h1 className="text-5xl font-bold mb-4">PracticeLink Magazine</h1>
          <p className="text-xl max-w-2xl mx-auto">Discover award-winning articles, expert career advice, and inspirational stories tailored for physicians and healthcare leaders.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resources.map((resource, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-100 flex flex-col">
              <div className="relative h-56 w-full">
                <Image
                  src={resource.image}
                  alt={resource.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="mb-4">
                  <span
                    className="inline-block px-3 py-1 rounded-sm text-white text-xs font-bold tracking-wider"
                    style={{ backgroundColor: resource.categoryColor }}
                  >
                    {resource.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#4E5B73] mb-2 leading-tight hover:text-[#F37021] cursor-pointer transition-colors">
                  {resource.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4 font-medium">
                  By {resource.author} <span className="mx-2">|</span> {resource.date}
                </p>
                <p className="text-gray-600 flex-1">{resource.description}</p>
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <button className="text-[#42B5EF] font-bold text-sm tracking-wide hover:underline uppercase">Read the Full Article &rarr;</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
