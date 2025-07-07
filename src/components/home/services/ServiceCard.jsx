'use client';

import { Button } from '@/components/ui/Navigation/Button';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function ServiceCard({ service }) {
  const router = useRouter();
  const [imageError, setImageError] = useState(false);

  const formatServiceType = (type) => {
  return type
    .split('-') // Split the string by hyphens
    .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize each word
    .join(' '); // Join the words with spaces
};

  const handleCardClick = () => {
    // Generate slug from title if serviceSlug doesn't exist
    const slug = service?.slug || service?.title.toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
    
    router.push(`/service/${slug}`);
  };

//   console.log('service Card Rendered:', service.image);

  return (
    <div
      className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-3 overflow-hidden border border-gray-100 hover:border-green-200"
      onClick={handleCardClick}
    >
      {/* Premium Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      {/* service Image */}
      <div className="relative h-52 w-full overflow-hidden">
        
          <Image
            src={service?.image}
            alt={service?.title}
            width={100}
            height={100}
            className="h-full w-full object-cover rounded-t-lg transition-transform duration-300 group-hover:scale-105"
            // onError={() => setImageError(true)}
          />
        
      {/* Enhanced Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* Premium Floating Action */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2.5 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-xl">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-600">
            <path d="M7 17L17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </div>
        
      </div> 

      {/* service Content */}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-700 transition-colors duration-300 line-clamp-2 leading-tight">
          {service?.title}
        </h3>

        <h3 className="text-md font-medium my-4 text-gray-900 group-hover:text-green-700 transition-colors duration-300 line-clamp-2 leading-tight">
          {service?.subtitle}
        </h3>

        <div className='flex items-center gap-2 mb-6 flex-wrap'>
          <span className='inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold bg-gradient-to-r from-green-100 to-green-200 text-green-800 border border-green-300/50'>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1.5">
              <rect width="20" height="14" x="2" y="5" rx="2" />
              <path d="M2 10h20" />
            </svg>
            Service
          </span>
          {/* <span className='inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 border border-blue-300/50'>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1.5">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {job?.region}
          </span> */}
        </div>

        {/* <div className='flex items-center gap-x-2 my-2'>
            <p className='text-lg font-semibold bg-secondary py-1 px-2 rounded-xl text-gray-100'>{formatServiceType(service.serviceType)}</p>
            <p className='text-lg font-semibold bg-accent-400 py-1 px-2 rounded-xl text-gray-50'>{service?.country}</p>
        </div> */}
        
        {/* <p className="text-gray-600 text-sm mb-4 flex-1 line-clamp-3 min-h-[4rem]">
          {service?.content.length > 120 
            ? `${service?.content.substring(0, 120)}...` 
            : service?.content
          }
        </p>   */}
      </div>

      {/* Author and button */}
        <div className=" flex items-center justify-between p-4 border-t border-gray-100">
          <div className="flex items-center text-sm text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-pen-icon lucide-user-pen"><path d="M11.5 15H7a4 4 0 0 0-4 4v2"/><path d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/><circle cx="10" cy="7" r="4"/></svg>
            {service?.author && (
              <span className="ml-2">{service?.author.substring(0, 20)}</span>
            )}
          </div>
          
          <div>
            <button
          className="group/btn inline-flex items-center px-4 py-2.5 bg-gradient-to-r from-green-600 to-blue-600 text-white text-sm font-semibold rounded-xl hover:from-green-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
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
        </div>

        {/* Premium Bottom Accent */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 via-blue-500 to-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
    </div>
  );
}
