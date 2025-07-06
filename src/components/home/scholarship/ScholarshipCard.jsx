'use client';

import { Button } from '@/components/ui/Navigation/Button';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function ScholarshipCard({ scholarship }) {
  const router = useRouter();
  const [imageError, setImageError] = useState(false);

  //   const formatScholarshipType = (type) => {
  //   return type
  //     .split('-') // Split the string by hyphens
  //     .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize each word
  //     .join(' '); // Join the words with spaces
  // };

  const handleCardClick = () => {
    // Generate slug from title if scholarshipSlug doesn't exist
    const slug = scholarship?.slug || scholarship?.title.toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();

    router.push(`/scholarship/${slug}`);
  };

  //   console.log('scholarship Card Rendered:', scholarship.image);

  return (
    <div
      className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-3 overflow-hidden border border-gray-100 hover:border-secondary-200"
      onClick={handleCardClick}
    >
      {/* Premium Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary-500/5 via-transparent to-accent-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      {/* Scholarship Image */}
      <div className="relative h-52 w-full overflow-hidden">
        <Image
          src={scholarship?.featuredImage}
          alt={scholarship?.title}
          width={400}
          height={300}
          className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
        />

        {/* Enhanced Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* Premium Floating Action */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2.5 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-xl">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-secondary-600">
            <path d="M7 17L17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </div>
      </div>

      {/* Enhanced Content Section */}
      <div className="p-6 relative z-10">
        <h3 className="text-xl font-bold mb-4 text-gray-900 group-hover:text-secondary-700 transition-colors duration-300 line-clamp-2 leading-tight">
          {scholarship?.title}
        </h3>

        <div className='flex items-center gap-2 mb-6 flex-wrap'>
          <span className='inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold bg-gradient-to-r from-secondary-100 to-secondary-200 text-secondary-800 border border-secondary-300/50'>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1.5">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
            {scholarship.scholarshipType}
          </span>
          <span className='inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold bg-gradient-to-r from-accent-100 to-accent-200 text-accent-800 border border-accent-300/50'>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1.5">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            {scholarship?.country}
          </span>
        </div>
      </div>

      {/* Premium Footer Section */}
      <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-gray-100/80">
        <div className="flex items-center text-sm text-gray-600">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-secondary-100 to-accent-100 mr-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-secondary-600">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          {scholarship?.author && (
            <span className="font-medium text-gray-700">{scholarship?.author.substring(0, 18)}</span>
          )}
        </div>

        <button
          className="group/btn inline-flex items-center px-4 py-2.5 bg-gradient-to-r from-secondary-600 to-accent-600 text-white text-sm font-semibold rounded-xl hover:from-secondary-700 hover:to-accent-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          onClick={(e) => {
            e.stopPropagation();
            handleCardClick();
          }}
        >
          <span className="mr-2">View Details</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover/btn:translate-x-1 transition-transform duration-200">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Premium Bottom Accent */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary-500 via-accent-500 to-primary-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
    </div>
  );
}
