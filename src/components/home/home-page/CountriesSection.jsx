"use client";

import React, { useState, useEffect, useRef } from 'react';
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
      country: "UK",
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
      keyBenefits: [
        "Access to 400+ universities across 30+ countries",
        "Diverse programs in English and local languages",
        "Affordable tuition and living costs",
        "Strong cultural and academic exchange programs"
      ],
      highlights: [
        { icon: Globe, text: "Diverse Programs", color: "bg-blue-100 text-blue-800" },
        { icon: Users, text: "Cultural Exchange", color: "bg-purple-100 text-purple-800" },
        { icon: DollarSign, text: "Affordable Costs", color: "bg-green-100 text-green-800" },
        { icon: Award, text: "Academic Excellence", color: "bg-yellow-100 text-yellow-800" }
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
      keyBenefits: [
        "Rapidly growing education sector with global partnerships",
        "English-taught programs in top universities",
        "Cultural diversity and rich heritage",
        "Strong focus on research and innovation"
      ],  
      highlights: [
        { icon: Globe, text: "Global Partnerships", color: "bg-blue-100 text-blue-800" },
        { icon: Users, text: "Cultural Diversity", color: "bg-purple-100 text-purple-800" },
        { icon: Award, text: "Research Focus", color: "bg-yellow-100 text-yellow-800" },
        { icon: DollarSign, text: "Affordable Tuition", color: "bg-green-100 text-green-800" }
      ],
      stats: {
        universities: "100+",
        visaSuccessRate: 90,
        averageCost: "AED 30-60K"
      },
      scholarships: "Sheikh Mohammed bin Rashid Al Maktoum Foundation offers full scholarships. Qatar University provides up to 100% tuition coverage."

    },
    {
      id: "Asia",
      code: "AS",
      country: "Asia",
      keyBenefits: [
        "Home to top universities in China, Japan, South Korea",
        "Affordable tuition and living costs",
        "Rich cultural experiences and language immersion",
        "Strong focus on technology and innovation"
      ],
      highlights: [
        { icon: GraduationCap, text: "Top Universities", color: "bg-red-100 text-red-800" },
        { icon: DollarSign, text: "Affordable Costs", color: "bg-green-100 text-green-800" },
        { icon: Globe, text: "Cultural Immersion", color: "bg-blue-100 text-blue-800" },
        { icon: Award, text: "Tech Innovation", color: "bg-yellow-100 text-yellow-800" }
      ],
      stats: {
        universities: "200+",
        visaSuccessRate: 85,
        averageCost: "¥100K-300K"
      },
      scholarships: "Chinese Government Scholarship covers tuition and living costs. MEXT Scholarships in Japan provide full funding."
    }
  ];

  const carouselImages = [
    {
      src: "/study-destination/generated-image.png",
      alt: "Study Abroad Experience",
      caption: "World-Class Education",
      description: "Discover amazing learning opportunities"
    },
    {
      src: "/study-destination/generated-image_1.png",
      alt: "Campus Life",
      caption: "Vibrant Campus Culture",
      description: "Experience diverse student communities"
    },
    {
      src: "/study-destination/generated-image_2.png",
      alt: "Academic Excellence",
      caption: "Academic Excellence",
      description: "Access top-tier universities worldwide"
    },
    {
      src: "/study-destination/generated-image_3.png",
      alt: "Global Opportunities",
      caption: "Global Opportunities",
      description: "Build your international career"
    }
  ];

  const [selectedCountry, setSelectedCountry] = useState(studyDestinations[0]);
  const [mapSvg, setMapSvg] = useState(null);
  const [countryList, setCountryList] = useState({});
  const mapRef = useRef(null);

  useEffect(() => {
    fetch('/countries/world.svg')
      .then(res => res.text())
      .then(setMapSvg);

    fetch('/countries/countryList.json')
      .then(res => res.json())
      .then(setCountryList);
  }, []);

  const handleCountryClick = (countryCode) => {
    const destination = studyDestinations.find(d => d.code === countryCode);
    if (destination) {
      setSelectedCountry(destination);
    }
  };

  useEffect(() => {
    if (mapRef.current) {
      const paths = mapRef.current.querySelectorAll('path');
      paths.forEach(path => {
        const countryCode = path.getAttribute('id');
        const destination = studyDestinations.find(d => d.code === countryCode);

        path.style.cursor = destination ? 'pointer' : 'default';
        path.style.transition = 'fill 0.3s ease';
        path.style.fill = selectedCountry.code === countryCode ? '#fbbf24' : (destination ? '#a5b4fc' : '#d1d5db');


        path.addEventListener('click', () => handleCountryClick(countryCode));
        path.addEventListener('mouseenter', () => {
          if (destination) {
            path.style.fill = '#facc15';
          }
        });
        path.addEventListener('mouseleave', () => {
          path.style.fill = selectedCountry.code === countryCode ? '#fbbf24' : (destination ? '#a5b4fc' : '#d1d5db');
        });
      });
    }
  }, [mapSvg, selectedCountry, studyDestinations]);


  return (
    <section className="relative py-16 md:py-20 lg:py-24 bg-gradient-to-br from-primary-50 via-neutral-50 to-secondary-50 overflow-hidden">
      {/* Enhanced Background decorative elements */}

      {/* Floating geometric shapes */}
      <div className="absolute top-16 right-20 w-40 h-40 bg-gradient-to-br from-primary-200 to-secondary-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 left-16 w-32 h-32 bg-gradient-to-br from-accent-200 to-primary-200 rounded-full opacity-30 animate-bounce"></div>

      {/* Additional floating elements */}
      <div className="absolute top-1/3 left-10 w-24 h-24 bg-gradient-to-r from-blue-200 to-purple-200 rounded-full opacity-25 animate-ping animation-delay-1000"></div>
      <div className="absolute bottom-1/3 right-32 w-20 h-20 bg-gradient-to-r from-green-200 to-blue-200 transform rotate-45 opacity-20 animate-spin animation-duration-slow"></div>

      {/* Hexagon shapes */}
      <div className="absolute top-1/4 right-1/4 w-16 h-16 bg-gradient-to-br from-yellow-200 to-orange-200 opacity-15 animate-pulse animation-delay-2000"
        style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
      </div>

      {/* Triangle shapes */}
      <div className="absolute bottom-1/4 left-1/3 w-12 h-12 bg-gradient-to-br from-purple-200 to-pink-200 opacity-20 animate-bounce animation-delay-500"
        style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}>
      </div>

      {/* Moving gradient orbs */}
      <div className="absolute top-20 left-1/2 w-36 h-36 bg-gradient-to-br from-cyan-200 via-blue-200 to-purple-200 rounded-full opacity-10 animate-float"></div>
      <div className="absolute bottom-32 right-1/3 w-28 h-28 bg-gradient-to-br from-pink-200 via-rose-200 to-red-200 rounded-full opacity-15 animate-float-reverse"></div>

      {/* Small twinkling dots */}
      <div className="absolute top-40 left-1/4 w-3 h-3 bg-yellow-400 rounded-full opacity-60 animate-twinkle"></div>
      <div className="absolute top-60 right-1/3 w-2 h-2 bg-blue-400 rounded-full opacity-50 animate-twinkle animation-delay-700"></div>
      <div className="absolute bottom-40 left-1/2 w-4 h-4 bg-green-400 rounded-full opacity-40 animate-twinkle animation-delay-1500"></div>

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

          <p className="text-lg text-gray-500 max-w-3xl mx-auto leading-relaxed">
            CareerRoam helps you explore the best study destinations based on your goals, budget, and long-term plans. Whether you’re looking for fully funded scholarships, work-friendly visas, or a safe and diverse learning environment — we bring you reliable insights and real opportunities from across the globe.
            Discover where you belong, and take the first step toward your international career journey.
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
                  images={carouselImages}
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
                <div className="absolute inset-0 opacity-50" ref={mapRef} dangerouslySetInnerHTML={{ __html: mapSvg }} />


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


