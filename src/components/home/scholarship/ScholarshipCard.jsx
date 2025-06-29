'use client';

import { Button } from '@/components/ui/Navigation/Button';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function ScholarshipCard({ scholarship }) {
  const router = useRouter();
  const [imageError, setImageError] = useState(false);

  const formatScholarshipType = (type) => {
  return type
    .split('-') // Split the string by hyphens
    .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize each word
    .join(' '); // Join the words with spaces
};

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
      className="bg-secondary-50 p-2 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group transform hover:-translate-y-2"
      onClick={handleCardClick}
    >
      {/* scholarship Image */}
      <div className="relative h-48 w-full overflow-hidden">
        
          <Image
            src={scholarship?.featuredImage}
            alt={scholarship?.title}
            width={100}
            height={100}
            className="h-full w-full object-cover rounded-t-lg transition-transform duration-300 group-hover:scale-105"
            // onError={() => setImageError(true)}
          />
        
        
        {/* Overlay with hover effect */}
        {/* <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button className="bg-white text-gray-800 px-4 py-2 rounded-lg font-medium shadow-lg">
              View Details
            </button>
          </div>
        </div> */}
      </div> 

      {/* scholarship Content */}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
          {scholarship?.title}
        </h3>

        <div className='flex items-center gap-x-2 my-2'>
            <p className='text-lg font-semibold bg-secondary py-1 px-2 rounded-xl text-gray-100'>{formatScholarshipType(scholarship.scholarshipType)}</p>
            <p className='text-lg font-semibold bg-accent-400 py-1 px-2 rounded-xl text-gray-50'>{scholarship?.country}</p>
        </div>
        
        {/* <p className="text-gray-600 text-sm mb-4 flex-1 line-clamp-3 min-h-[4rem]">
          {scholarship?.content.length > 120 
            ? `${scholarship?.content.substring(0, 120)}...` 
            : scholarship?.content
          }
        </p>   */}
      </div>

      {/* Author and button */}
        <div className=" flex items-center justify-between p-4 border-t border-gray-100">
          <div className="flex items-center text-sm text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-pen-icon lucide-user-pen"><path d="M11.5 15H7a4 4 0 0 0-4 4v2"/><path d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/><circle cx="10" cy="7" r="4"/></svg>
            {scholarship?.author && (
              <span className="ml-2">{scholarship?.author.substring(0, 20)}</span>
            )}
          </div>
          
          <div>
            <Button variant="outline" size="sm" className="px-4 py-2 text-sm font-medium">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/><path d="M5 12h14"/></svg>
              View Details
            </Button>
          </div>
        </div>
    </div>
  );
}
