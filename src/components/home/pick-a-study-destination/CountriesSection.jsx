// "use client";
// import React from 'react';
// import CountryCard from '@/components/home/pick-a-study-destination/CountryCard';

// const CountriesSection = () => {
//   const countries = [
//     {
//       country: "United States",
//     //   flag: "/pick-a-study-destination/usa-flag.png",
//       image: "/pick-a-study-destination/usa.jpg",
//       description: "Home to world's top universities with cutting-edge research opportunities and diverse academic programs.",
//       features: ["Top Rankings", "Research Opportunities", "Diverse Programs", "Post-Study Work"],
//       universities: "4000+",
//       visaSuccessRate: 95,
//       averageCost: "$35-70K",
//       popularCourses: ["Computer Science", "Business Administration", "Engineering", "Medicine"],
//       scholarships: "Fulbright Program offers full tuition coverage. Merit scholarships up to $86,258 available at top universities like Harvard, MIT, and Stanford[4][5]."
//     },
//     {
//       country: "United Kingdom",
//     //   flag: "/pick-a-study-destination/uk-flag.png",
//       image: "/pick-a-study-destination/uk.jpg",
//       description: "Rich academic heritage with world-renowned universities offering globally recognized degrees.",
//       features: ["Historic Universities", "1-Year Masters", "Global Recognition", "Cultural Diversity"],
//       universities: "150+",
//       visaSuccessRate: 92,
//       averageCost: "£15-35K",
//       popularCourses: ["Business Studies", "Law", "Literature", "Economics"],
//       scholarships: "Chevening Scholarships cover full tuition and living expenses. GREAT Scholarships offer £10,000 funding. Commonwealth Scholarships available for developing countries[9][11]."
//     },
//     {
//       country: "Canada",
//     //   flag: "/pick-a-study-destination/canada-flag.png",
//       image: "/pick-a-study-destination/canada.jpg",
//       description: "Affordable quality education with excellent post-graduation work opportunities and pathway to PR.",
//       features: ["Affordable Fees", "PR Pathway", "Safe Environment", "Multicultural"],
//       universities: "100+",
//       visaSuccessRate: 98,
//       averageCost: "CAD 15-40K",
//       popularCourses: ["Information Technology", "Healthcare", "Engineering", "Business"],
//       scholarships: "Vanier Canada Graduate Scholarships provide $50,000 annually. Lester B. Pearson International Scholarships cover full tuition at University of Toronto[10]."
//     },
//     {
//       country: "Australia",
//     //   flag: "/pick-a-study-destination/australia-flag.png",
//       image: "/pick-a-study-destination/australia.jpg",
//       description: "High-quality education with beautiful landscapes and excellent work-life balance for students.",
//       features: ["Work While Study", "High Quality", "Beautiful Climate", "Research Excellence"],
//       universities: "43+",
//       visaSuccessRate: 94,
//       averageCost: "AUD 20-50K",
//       popularCourses: ["Mining Engineering", "Marine Science", "Agriculture", "Tourism"],
//       scholarships: "Australia Awards offer fully funded scholarships. University scholarships up to $40,000 per year. Melbourne Research Scholarships available for PhD students[12][16]."
//     },
//     {
//       country: "Europe",
//     //   flag: "/pick-a-study-destination/europe-flag.png",
//       image: "/pick-a-study-destination/europe.webp",
//       description: "Diverse educational landscape with low-cost tuition and rich cultural experiences across multiple countries.",
//       features: ["Low/No Tuition", "Cultural Diversity", "EU Access", "Historic Universities"],
//       universities: "1000+",
//       visaSuccessRate: 89,
//       averageCost: "€500-25K",
//       popularCourses: ["Engineering", "Arts & Culture", "Business", "Research"],
//       scholarships: "Erasmus+ covers tuition and living costs. DAAD Scholarships in Germany. Eiffel Excellence Scholarships in France up to €5,000[17][19]."
//     },
//     // {
//     //   country: "Asia",
//     // //   flag: "/pick-a-study-destination/asia-flag.png",
//     //   image: "/pick-a-study-destination/asia.jpg",
//     //   description: "Rapidly growing education hub with innovative programs and strong industry connections.",
//     //   features: ["Innovation Hub", "Industry Links", "Emerging Markets", "Technology Focus"],
//     //   universities: "500+",
//     //   visaSuccessRate: 91,
//     //   averageCost: "$8-35K",
//     //   popularCourses: ["Technology", "Business", "Engineering", "Medicine"],
//     //   scholarships: "Asian universities offer various merit scholarships. Singapore provides full tuition waivers. Taiwan scholarships up to 6,000 NTD monthly stipend[18]."
//     // },
//     // {
//     //   country: "Middle East",
//     //   flag: "/pick-a-study-destination/middle-east-flag.png",
//     //   image: "/pick-a-study-destination/middle-east.jpg",
//     //   description: "Emerging education destination with state-of-the-art facilities and strategic global location.",
//     //   features: ["Modern Facilities", "Strategic Location", "Tax-Free Income", "Multicultural"],
//     //   universities: "200+",
//     //   visaSuccessRate: 93,
//     //   averageCost: "$15-50K",
//     //   popularCourses: ["Business", "Engineering", "Medicine", "Energy Studies"],
//     //   scholarships: "UAE offers Sheikh Hamdan scholarships covering full tuition. Qatar provides HBKU scholarships with monthly stipends. Saudi King Abdulaziz University full funding available[20][23][26]."
//     // }
//   ];

//   const handleExplore = (countryName) => {
//     console.log(`Exploring ${countryName}`);
//     // Add routing or modal logic here
//   };

//   return (
//     <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-primary-50 via-neutral-50 to-secondary-50 relative overflow-hidden">
//       {/* Background decorative elements */}
//       <div className="absolute top-16 md:top-20 right-10 md:right-20 w-24 h-24 md:w-40 md:h-40 bg-primary-200 rounded-full opacity-20 animate-pulse"></div>
//       <div className="absolute bottom-20 md:bottom-32 left-8 md:left-16 w-20 h-20 md:w-32 md:h-32 bg-accent-200 rounded-full opacity-30 animate-bounce"></div>
//       <div className="absolute top-1/2 left-1/4 md:left-1/3 w-12 h-12 md:w-20 md:h-20 bg-secondary-200 rounded-full opacity-25 animate-float"></div>
      
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         {/* Section Header */}
//         <div className="text-center mb-8 md:mb-12">
//           <div className="inline-flex items-center px-3 py-2 md:px-4 md:py-2 bg-gradient-to-r from-secondary-500 to-accent-500 text-white text-xs md:text-sm font-medium rounded-full mb-4 md:mb-6 shadow-lg">
//             <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-primary-400 rounded-full mr-2 animate-ping"></span>
//             Study Destinations
//           </div>
          
//           <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-neutral-900 leading-tight mb-4 md:mb-6 px-4">
//             Choose Your Dream 
//             <span className="bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent"> Study Destination</span>
//           </h2>
          
//           <p className="text-base md:text-lg lg:text-xl text-neutral-700 max-w-3xl mx-auto leading-relaxed mb-6 md:mb-8 px-4">
//             Explore world-class education opportunities across the globe. From prestigious universities to cultural experiences, find the perfect country for your academic journey.
//           </p>
//         </div>

//         {/* Countries Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
//           {countries.map((country, index) => (
//             <CountryCard
//               key={index}
//               {...country}
//               onExplore={handleExplore}
//             />
//           ))}
//         </div>

//         {/* Bottom CTA Section */}
//         <div className="text-center bg-white/70 backdrop-blur-sm rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg mx-4 md:mx-0">
//           <h3 className="text-xl md:text-2xl font-bold text-neutral-900 mb-3 md:mb-4">
//             Can't Find Your Preferred Destination?
//           </h3>
//           <p className="text-sm md:text-base text-neutral-700 mb-4 md:mb-6 max-w-2xl mx-auto px-2">
//             We work with universities in 50+ countries worldwide. Let our expert counselors help you find the perfect destination based on your goals and preferences.
//           </p>
//           <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
//             <button className="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-secondary-500 to-secondary-600 hover:from-secondary-600 hover:to-secondary-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 text-sm md:text-base">
//               Schedule Free Consultation
//               <svg className="ml-2 w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
//               </svg>
//             </button>
//             <button className="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 border-2 border-accent-400 text-accent-600 hover:bg-accent-400 hover:text-white font-semibold rounded-lg transition-all duration-300 text-sm md:text-base">
//               View All Destinations
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CountriesSection;

//-----------------------------------------------
// components/sections/CountriesSection.jsx
"use client";

import React, { useState, useRef } from 'react';
import CountryCard from '@/components/home/pick-a-study-destination/CountryCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';
// import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';

const CountriesSection = () => {
  const countries = [
    {
      country: "United States",
    //   flag: "/pick-a-study-destination/usa-flag.png",
      image: "/pick-a-study-destination/usa.jpg",
      description: "Home to world's top universities with cutting-edge research opportunities and diverse academic programs.",
      features: ["Top Rankings", "Research Opportunities", "Diverse Programs", "Post-Study Work"],
      universities: "4000+",
      visaSuccessRate: 95,
      averageCost: "$35-70K",
      popularCourses: ["Computer Science", "Business Administration", "Engineering", "Medicine"],
      scholarships: "Fulbright Program offers full tuition coverage. Merit scholarships up to $86,258 available at top universities like Harvard, MIT, and Stanford[4][5]."
    },
    {
      country: "United Kingdom",
    //   flag: "/pick-a-study-destination/uk-flag.png",
      image: "/pick-a-study-destination/uk.jpg",
      description: "Rich academic heritage with world-renowned universities offering globally recognized degrees.",
      features: ["Historic Universities", "1-Year Masters", "Global Recognition", "Cultural Diversity"],
      universities: "150+",
      visaSuccessRate: 92,
      averageCost: "£15-35K",
      popularCourses: ["Business Studies", "Law", "Literature", "Economics"],
      scholarships: "Chevening Scholarships cover full tuition and living expenses. GREAT Scholarships offer £10,000 funding. Commonwealth Scholarships available for developing countries[9][11]."
    },
    {
      country: "Canada",
    //   flag: "/pick-a-study-destination/canada-flag.png",
      image: "/pick-a-study-destination/canada.jpg",
      description: "Affordable quality education with excellent post-graduation work opportunities and pathway to PR.",
      features: ["Affordable Fees", "PR Pathway", "Safe Environment", "Multicultural"],
      universities: "100+",
      visaSuccessRate: 98,
      averageCost: "CAD 15-40K",
      popularCourses: ["Information Technology", "Healthcare", "Engineering", "Business"],
      scholarships: "Vanier Canada Graduate Scholarships provide $50,000 annually. Lester B. Pearson International Scholarships cover full tuition at University of Toronto[10]."
    },
    {
      country: "Australia",
    //   flag: "/pick-a-study-destination/australia-flag.png",
      image: "/pick-a-study-destination/australia.jpg",
      description: "High-quality education with beautiful landscapes and excellent work-life balance for students.",
      features: ["Work While Study", "High Quality", "Beautiful Climate", "Research Excellence"],
      universities: "43+",
      visaSuccessRate: 94,
      averageCost: "AUD 20-50K",
      popularCourses: ["Mining Engineering", "Marine Science", "Agriculture", "Tourism"],
      scholarships: "Australia Awards offer fully funded scholarships. University scholarships up to $40,000 per year. Melbourne Research Scholarships available for PhD students[12][16]."
    },
    {
      country: "Europe",
    //   flag: "/pick-a-study-destination/europe-flag.png",
      image: "/pick-a-study-destination/europe.webp",
      description: "Diverse educational landscape with low-cost tuition and rich cultural experiences across multiple countries.",
      features: ["Low/No Tuition", "Cultural Diversity", "EU Access", "Historic Universities"],
      universities: "1000+",
      visaSuccessRate: 89,
      averageCost: "€500-25K",
      popularCourses: ["Engineering", "Arts & Culture", "Business", "Research"],
      scholarships: "Erasmus+ covers tuition and living costs. DAAD Scholarships in Germany. Eiffel Excellence Scholarships in France up to €5,000[17][19]."
    },
    // {
    //   country: "Asia",
    // //   flag: "/pick-a-study-destination/asia-flag.png",
    //   image: "/pick-a-study-destination/asia.jpg",
    //   description: "Rapidly growing education hub with innovative programs and strong industry connections.",
    //   features: ["Innovation Hub", "Industry Links", "Emerging Markets", "Technology Focus"],
    //   universities: "500+",
    //   visaSuccessRate: 91,
    //   averageCost: "$8-35K",
    //   popularCourses: ["Technology", "Business", "Engineering", "Medicine"],
    //   scholarships: "Asian universities offer various merit scholarships. Singapore provides full tuition waivers. Taiwan scholarships up to 6,000 NTD monthly stipend[18]."
    // },
    // {
    //   country: "Middle East",
    //   flag: "/pick-a-study-destination/middle-east-flag.png",
    //   image: "/pick-a-study-destination/middle-east.jpg",
    //   description: "Emerging education destination with state-of-the-art facilities and strategic global location.",
    //   features: ["Modern Facilities", "Strategic Location", "Tax-Free Income", "Multicultural"],
    //   universities: "200+",
    //   visaSuccessRate: 93,
    //   averageCost: "$15-50K",
    //   popularCourses: ["Business", "Engineering", "Medicine", "Energy Studies"],
    //   scholarships: "UAE offers Sheikh Hamdan scholarships covering full tuition. Qatar provides HBKU scholarships with monthly stipends. Saudi King Abdulaziz University full funding available[20][23][26]."
    // }
  ];

  const [offset, setOffset] = useState(0);
  const containerRef = useRef(null);

  const CARD_WIDTH_XL = 280; // approximate width + gap for one card at xl
  const VISIBLE_COUNT_XL = 4;

  const slide = (direction) => {
    const maxOffset = (countries.length - VISIBLE_COUNT_XL) * CARD_WIDTH_XL;
    let newOffset = offset + (direction === 'left' ? -CARD_WIDTH_XL : CARD_WIDTH_XL);
    if (newOffset < 0) newOffset = 0;
    if (newOffset > maxOffset) newOffset = maxOffset;
    setOffset(newOffset);
    containerRef.current?.scrollTo({ left: newOffset, behavior: 'smooth' });
  };

  return (
    <section className="relative py-12 bg-gradient-to-br from-primary-50 via-neutral-50 to-secondary-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + nav */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-neutral-900">
              Choose Your Dream{' '}
              <span className="bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent">
                Study Destination
              </span>
            </h2>
            <p className="mt-2 text-neutral-700">
              Explore world-class education opportunities across the globe.
            </p>
          </div>
          <div className="space-x-2">
            <button
              onClick={() => slide('left')}
              className="p-2 bg-white rounded-full shadow hover:bg-neutral-100"
            >
              <ChevronLeft className="w-5 h-5 text-neutral-700"/>
            </button>
            <button
              onClick={() => slide('right')}
              className="p-2 bg-white rounded-full shadow hover:bg-neutral-100"
            >
              <ChevronRight className="w-5 h-5 text-neutral-700" />
            </button>
          </div>
        </div>

        {/* Slider container */}
        <div
          ref={containerRef}
          className="flex space-x-10 overflow-x-hidden xl:overflow-x-auto scrollbar-hide"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {countries.map((c, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 scroll-pl-6 xl:scroll-snap-always xl:scroll-snap-start"
              style={{ width: CARD_WIDTH_XL }}
            >
              <CountryCard {...c} onExplore={() => console.log('Explore', c.country)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CountriesSection;

