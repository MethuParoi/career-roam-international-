// components/molecules/CountryCard.jsx
import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/Navigation/Button';

const CountryCard = ({
  country,
  flag,
  image,
  description,
  features,
  universities,
  visaSuccessRate,
  averageCost,
  popularCourses,
  scholarships,
  onExplore
}) => {
  return (
    <div className="bg-white shadow-xl rounded-lg h-full flex flex-col overflow-hidden group hover:scale-105 transition-all duration-300 hover:shadow-2xl cursor-pointer ">
      {/* Header with country image and flag */}
      <div className="relative h-32 sm:h-40 md:h-48 mb-3 md:mb-4 overflow-hidden rounded-t-lg">
        <Image
          src={image}
          alt={`Study in ${country}`}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        
        
        
        {/* Visa success rate badge */}
        {/* <div className="absolute top-2 md:top-4 right-2 md:right-4 bg-gradient-to-r from-accent-500 to-accent-600 text-white px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-semibold shadow-lg">
          {visaSuccessRate}% Visa Success
        </div> */}
      </div>

      {/* Card Content - This replaces the imported Card component */}
      <div className="flex-1 flex flex-col p-3 md:p-4 space-y-3 md:space-y-4">
        {/* Country Name */}
        <h3 className="text-lg md:text-xl font-semibold text-accent-900 truncate">
            {country}
        </h3>
        {/* Description */}
        <p className="text-xs md:text-sm text-neutral-700 leading-relaxed line-clamp-3 md:line-clamp-none">
          {description}
        </p>

        {/* Key features */}
        <div>
          <h4 className="text-xs md:text-sm font-semibold text-neutral-800 mb-2">Key Highlights:</h4>
          <div className="flex flex-wrap gap-1 md:gap-2">
            {features.slice(0, 3).map((feature, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2 md:px-3 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>

        {/* Statistics */}
        {/* <div className="grid grid-cols-2 gap-2 md:gap-4">
          <div className="text-center p-2 md:p-3 bg-secondary-50 rounded-lg">
            <div className="text-sm md:text-lg font-bold text-secondary-600">{universities}</div>
            <div className="text-xs text-secondary-600">Universities</div>
          </div>
          <div className="text-center p-2 md:p-3 bg-accent-50 rounded-lg">
            <div className="text-sm md:text-lg font-bold text-accent-600">{averageCost}</div>
            <div className="text-xs text-accent-600">Annual Cost</div>
          </div>
        </div> */}

        

        {/* CTA Button */}
        <div className="mt-auto py-5">
          <Button
            variant="default"
            size="sm"
            onClick={() => onExplore(country)}
            className="w-full bg-gradient-to-r from-secondary-600 to-accent-600 text-white font-semibold hover:text-gray-100 rounded-lg  transition-all duration-300 text-sm md:text-base cursor-pointer shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Explore {country}
            <svg className="ml-1 md:ml-2 w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CountryCard;
