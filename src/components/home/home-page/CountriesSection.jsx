"use client";

import React, { useState, useEffect } from 'react';
import { GraduationCap, DollarSign, MapPin, Users, Star, Award, Globe, Briefcase } from 'lucide-react';
import PhotoCarousel from '@/components/ui/PhotoCarousel';
import { useAppContext } from '@/context-api/appContext';
import { useRouter } from 'next/navigation';

const CountriesSection = () => {
  const { setRegionFilter} = useAppContext();

  const router = useRouter();
  // Study destination countries with enhanced data
  const studyDestinations = [
    {
      id: "US",
      code: "US",
      country: "US",
      image: "/pick-a-study-destination/usa.jpg",
      carouselImages: [
        { src: "/pick-a-study-destination/usa.jpg", alt: "University Campus", caption: "World-Class Universities", description: "Harvard, MIT, Stanford and more" },
        { src: "/hero/hero.avif", alt: "Student Life", caption: "Vibrant Student Life", description: "Diverse campus communities" },
        { src: "/pick-a-study-destination/usa.jpg", alt: "Innovation Hub", caption: "Innovation Centers", description: "Silicon Valley and tech hubs" }
      ],
      keyBenefits: [
        "Home to world's top-ranked universities (Harvard, MIT, Stanford)",
        "Cutting-edge research opportunities and innovation hubs",
        "Diverse academic programs across all fields",
        "Strong post-study work visa and career opportunities"
      ],
      highlights: [
        { icon: Star, text: "Top Rankings", color: "bg-yellow-100 text-yellow-800" },
        { icon: Award, text: "Research Excellence", color: "bg-blue-100 text-blue-800" },
        { icon: Globe, text: "Global Recognition", color: "bg-green-100 text-green-800" },
        { icon: Briefcase, text: "Career Opportunities", color: "bg-purple-100 text-purple-800" }
      ],
      stats: {
        universities: "4000+",
        visaSuccessRate: 95,
        averageCost: "$35-70K"
      },
      scholarships: "Fulbright Program offers full tuition coverage. Merit scholarships up to $86,258 at top universities."
    },
    {
      id: "Uk",
      code: "GB",
      country: "Uk",
      image: "/pick-a-study-destination/uk.jpg",
      carouselImages: [
        { src: "/pick-a-study-destination/uk.jpg", alt: "Historic Universities", caption: "Historic Excellence", description: "Oxford, Cambridge heritage" },
        { src: "/pick-a-study-destination/uk.jpg", alt: "Modern Campus", caption: "Modern Facilities", description: "State-of-the-art research centers" }
      ],
      keyBenefits: [
        "Rich academic heritage with world-renowned institutions",
        "Shorter degree programs (1-year Masters)",
        "Globally recognized qualifications",
        "Gateway to European opportunities"
      ],
      highlights: [
        { icon: GraduationCap, text: "Historic Universities", color: "bg-red-100 text-red-800" },
        { icon: Award, text: "1-Year Masters", color: "bg-blue-100 text-blue-800" },
        { icon: Globe, text: "Global Recognition", color: "bg-green-100 text-green-800" },
        { icon: Users, text: "Cultural Diversity", color: "bg-purple-100 text-purple-800" }
      ],
      stats: {
        universities: "150+",
        visaSuccessRate: 92,
        averageCost: "£15-35K"
      },
      scholarships: "Chevening Scholarships cover full tuition. GREAT Scholarships offer £10,000 funding."
    },
    {
      id: "Canada",
      code: "CA",
      country: "Canada",
      image: "/pick-a-study-destination/canada.jpg",
      carouselImages: [
        { src: "/pick-a-study-destination/canada.jpg", alt: "Beautiful Landscapes", caption: "Beautiful Canada", description: "Stunning natural landscapes" },
        { src: "/pick-a-study-destination/canada.jpg", alt: "Multicultural Cities", caption: "Multicultural Cities", description: "Toronto, Vancouver, Montreal" }
      ],
      keyBenefits: [
        "Affordable quality education with excellent value",
        "Clear pathway to permanent residence",
        "Safe, welcoming multicultural environment",
        "Strong post-graduation work opportunities"
      ],
      highlights: [
        { icon: DollarSign, text: "Affordable Fees", color: "bg-green-100 text-green-800" },
        { icon: MapPin, text: "PR Pathway", color: "bg-blue-100 text-blue-800" },
        { icon: Users, text: "Safe Environment", color: "bg-purple-100 text-purple-800" },
        { icon: Globe, text: "Multicultural", color: "bg-yellow-100 text-yellow-800" }
      ],
      stats: {
        universities: "100+",
        visaSuccessRate: 98,
        averageCost: "CAD 15-40K"
      },
      scholarships: "Vanier Canada Graduate Scholarships provide $50,000 annually."
    },
    {
      id: "Australia",
      code: "AU",
      country: "Australia",
      image: "/pick-a-study-destination/australia.jpg",
      carouselImages: [
        { src: "/pick-a-study-destination/australia.jpg", alt: "Australian Cities", caption: "Modern Australia", description: "Sydney, Melbourne, Brisbane" },
        { src: "/pick-a-study-destination/australia.jpg", alt: "Beach Lifestyle", caption: "Lifestyle Balance", description: "Beach culture and academics" }
      ],
      keyBenefits: [
        "High-quality education with excellent global rankings",
        "Work while you study opportunities",
        "Beautiful climate and lifestyle balance",
        "Strong research and innovation focus"
      ],
      highlights: [
        { icon: Briefcase, text: "Work While Study", color: "bg-blue-100 text-blue-800" },
        { icon: Star, text: "High Quality", color: "bg-yellow-100 text-yellow-800" },
        { icon: Globe, text: "Beautiful Climate", color: "bg-green-100 text-green-800" },
        { icon: Award, text: "Research Excellence", color: "bg-purple-100 text-purple-800" }
      ],
      stats: {
        universities: "43+",
        visaSuccessRate: 94,
        averageCost: "AUD 20-50K"
      },
      scholarships: "Australia Awards offer fully funded scholarships. University scholarships up to $40,000 per year."
    },
    {
      id: "Europe",
      code: "EU",
      country: "Europe",
      image: "/pick-a-study-destination/europe.webp",
      carouselImages: [
        { src: "/pick-a-study-destination/europe.webp", alt: "German Engineering", caption: "Engineering Excellence", description: "World-renowned technical education" },
        { src: "/pick-a-study-destination/europe.webp", alt: "Historic Cities", caption: "Rich Culture", description: "Berlin, Munich, Hamburg" }
      ],
      keyBenefits: [
        "Affordable or no tuition fees in many countries",
        "High-quality education with strong industry links",
        "Diverse cultural experiences across multiple countries",
        "Access to the European job market"
      ],
      highlights: [
        { icon: DollarSign, text: "Low/No Fees", color: "bg-green-100 text-green-800" },
        { icon: Award, text: "Engineering Excellence", color: "bg-blue-100 text-blue-800" },
        { icon: Briefcase, text: "Industry Links", color: "bg-purple-100 text-purple-800" },
        { icon: Globe, text: "EU Access", color: "bg-yellow-100 text-yellow-800" }
      ],
      stats: {
        universities: "400+",
        visaSuccessRate: 89,
        averageCost: "€500-3K"
      },
      scholarships: "DAAD Scholarships available. Erasmus+ covers tuition and living costs."
    },
    { 
      id: "Middle East",
      code: "ME",
      country: "Middle East",
      image: "/pick-a-study-destination/middle-east.jpg",
      carouselImages: [
        { src: "/pick-a-study-destination/middle-east.jpg", alt: "Modern Campuses", caption: "Modern Campuses", description: "Innovative education facilities" },
        { src: "/pick-a-study-destination/middle-east.jpg", alt: "Cultural Heritage", caption: "Cultural Heritage", description: "Rich history and traditions" }
      ],
      keyBenefits: [
        "Rapidly growing education sector",
        "Strong focus on research and innovation",
        "Cultural diversity and rich heritage",
        "Strategic location for global business"
      ],
      highlights: [
        { icon: Globe, text: "Cultural Diversity", color: "bg-yellow-100 text-yellow-800" },
        { icon: Award, text: "Research Focus", color: "bg-blue-100 text-blue-800" },
        { icon: Briefcase, text: "Global Business Hub", color: "bg-purple-100 text-purple-800" },
        { icon: Users, text: "Heritage & Tradition", color: "bg-green-100 text-green-800" }
      ],
      stats: {
        universities: "200+",
        visaSuccessRate: 90,
        averageCost: "AED 30-80K"
      },
      scholarships: "Sheikh Mohammed bin Rashid Al Maktoum Foundation offers scholarships for top students. Qatar University provides full tuition coverage."
    },
    {
      id: "Asia",
      code: "AS",
      country: "Asia",
      image: "/pick-a-study-destination/asia.jpg",
      carouselImages: [
        { src: "/pick-a-study-destination/asia.jpg", alt: "Technological Innovation", caption: "Tech Innovation", description: "Leading in technology and research" },
        { src: "/pick-a-study-destination/asia.jpg", alt: "Cultural Richness", caption: "Cultural Richness", description: "Diverse cultures and traditions" }
      ],
      keyBenefits: [
        "Rapidly growing education sector with global recognition",
        "Strong focus on technology and innovation",
        "Affordable tuition fees compared to Western countries",
        "Diverse cultural experiences"
      ],
      highlights: [
        { icon: Star, text: "Tech Innovation", color: "bg-yellow-100 text-yellow-800" },
        { icon: Award, text: "Global Recognition", color: "bg-blue-100 text-blue-800" },
        { icon: Globe, text: "Cultural Diversity", color: "bg-green-100 text-green-800" },
        { icon: Users, text: "Affordable Fees", color: "bg-purple-100 text-purple-800" }
      ],
      stats: {
        universities: "300+",
        visaSuccessRate: 85,
        averageCost: "$10-30K"
      },
      scholarships: "Asian Development Bank-Japan Scholarship Program offers full funding. Various national scholarships available."
    }
  ];

  const [selectedCountry, setSelectedCountry] = useState(studyDestinations[0]);

  return (
    <section className="relative py-16 md:py-20 lg:py-24 bg-gradient-to-br from-primary-50 via-neutral-50 to-secondary-50 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-16 right-20 w-40 h-40 bg-primary-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 left-16 w-32 h-32 bg-accent-200 rounded-full opacity-30 animate-bounce"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-secondary-500 to-accent-500 text-white text-sm font-medium rounded-full mb-6 shadow-lg">
            <MapPin className="w-4 h-4 mr-2" />
            Study Destinations
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 leading-tight mb-6">
            Choose Your Dream
            <span className="bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent"> Study Destination</span>
          </h2>

          <p className="text-lg text-neutral-700 max-w-3xl mx-auto leading-relaxed">
            Click on a country to explore world-class education opportunities and find the perfect destination for your academic journey.
          </p>
        </div>

        {/* Main Interactive Container */}
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 lg:gap-8 items-stretch">

          {/* Photo Carousel */}
          <div className="xl:col-span-3 order-2 xl:order-1 flex">
            <div className="bg-white rounded-3xl shadow-xl p-4 lg:p-6 border border-gray-100 flex flex-col w-full">
              {/* Photo Carousel - Takes up available space */}
              <div className="flex-1 flex flex-col min-h-0">
                <PhotoCarousel
                  images={selectedCountry.carouselImages}
                  autoSlide={true}
                  autoSlideInterval={4000}
                />
              </div>

              {/* Country Selection */}
              <div className="flex flex-wrap gap-2 justify-center mt-4 lg:mt-6 flex-shrink-0">
                {studyDestinations.map((destination) => (
                  <button
                    key={destination.id}
                    onClick={() => setSelectedCountry(destination)}
                    className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer ${selectedCountry?.id === destination.id
                      ? 'bg-gradient-to-r from-secondary-600 to-accent-600 text-white shadow-lg transform scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md'
                      }`}
                  >
                    {destination.country}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Country Information Panel */}
          <div className="xl:col-span-2 order-1 xl:order-2 flex">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden xl:sticky xl:top-8 w-full flex flex-col xl:max-h-screen">
              {/* Country Header */}
              <div className="relative h-40 sm:h-48 lg:h-52 bg-gradient-to-br from-secondary-600 via-primary-600 to-accent-600 overflow-hidden">
                {/* World Map Background */}
                <div className="absolute inset-0 opacity-50">
                  <img
                    src="/countries/world.svg"
                    alt="World Map"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>

                {/* Country Flag and Info */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                  <div className="flex items-end justify-between">
                    <div className="flex-1">
                      {/* Country Code Badge */}
                      <div className="inline-flex items-center px-3 py-1 bg-white/90 backdrop-blur-sm text-secondary-700 text-xs font-bold rounded-full mb-3 shadow-lg">
                        <Globe className="w-3 h-3 mr-1.5" />
                        {selectedCountry.code}
                      </div>

                      {/* Country Name */}
                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-1 drop-shadow-lg">
                        {selectedCountry.country}
                      </h3>

                      {/* Subtitle with enhanced styling */}
                      <div className="flex items-center text-white drop-shadow-md">
                        <MapPin className="w-4 h-4 mr-2" />
                        <span className="text-sm sm:text-base font-semibold">Premier Study Destination</span>
                      </div>
                    </div>

                    {/* Decorative Element */}
                    <div className="hidden sm:flex items-center justify-center w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full shadow-lg">
                      <GraduationCap className="w-8 h-8 text-secondary-600" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-6 xl:overflow-y-auto xl:max-h-[calc(100vh-16rem)] flex-1 flex flex-col">
                {/* Key Benefits */}
                <div className="mb-4 sm:mb-6 flex-1">
                  <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">Why Choose {selectedCountry.country}?</h4>
                  <ul className="space-y-2">
                    {selectedCountry.keyBenefits.map((benefit, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-secondary-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-700 text-xs sm:text-sm leading-relaxed">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Highlights */}
                <div className="mb-4 sm:mb-6 flex-shrink-0">
                  <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">Key Highlights</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedCountry.highlights.map((highlight, index) => {
                      const IconComponent = highlight.icon;
                      return (
                        <div key={index} className={`flex items-center px-2 sm:px-3 py-2 rounded-lg text-xs font-medium ${highlight.color}`}>
                          <IconComponent className="w-3 sm:w-4 h-3 sm:h-4 mr-2 flex-shrink-0" />
                          <span className="truncate">{highlight.text}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Stats */}
                {/* <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-gray-50 rounded-xl flex-shrink-0">
                  <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
                    <div className="min-w-0">
                      <div className="text-sm sm:text-lg font-bold text-secondary-600 truncate">{selectedCountry.stats.universities}</div>
                      <div className="text-xs text-gray-600">Universities</div>
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm sm:text-lg font-bold text-secondary-600">{selectedCountry.stats.visaSuccessRate}%</div>
                      <div className="text-xs text-gray-600">Visa Success</div>
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm sm:text-lg font-bold text-secondary-600 truncate">{selectedCountry.stats.averageCost}</div>
                      <div className="text-xs text-gray-600">Annual Cost</div>
                    </div>
                  </div>
                </div> */}

                {/* Scholarships Info */}
                {/* <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200 flex-shrink-0">
                  <h5 className="font-semibold text-gray-900 mb-2 flex items-center text-sm sm:text-base">
                    <Award className="w-4 h-4 mr-2 text-yellow-600 flex-shrink-0" />
                    Scholarship Opportunities
                  </h5>
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{selectedCountry.scholarships}</p>
                </div> */}

                {/* CTA Button */}
                <div className="mt-auto flex-shrink-0">
                  <button
                    onClick={() => {
                      setRegionFilter(selectedCountry.country);
                      router.push(`/all-scholarships`);
                    }}
                   className="w-full bg-gradient-to-r from-secondary-600 to-accent-600 hover:from-secondary-700 hover:to-accent-700 text-white font-semibold py-3 px-4 sm:px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl text-sm sm:text-base cursor-pointer">
                    Explore {selectedCountry.country} Programs →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CountriesSection;


