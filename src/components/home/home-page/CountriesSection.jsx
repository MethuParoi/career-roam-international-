"use client";

import React, { useState, useEffect } from 'react';
import { GraduationCap, DollarSign, MapPin, Users, Star, Award, Globe, Briefcase } from 'lucide-react';
import countryList from '../../../../public/countries/countryList.json';

const CountriesSection = () => {
  const [mapSvg, setMapSvg] = useState('');

  useEffect(() => {
    fetch('/countries/world.svg')
      .then((res) => res.text())
      .then((text) => setMapSvg(text));
  }, []);

  // Study destination countries with enhanced data
  const studyDestinations = [
    {
      id: "United States",
      code: "US",
      svgClass: "United States",
      country: "United States",
      image: "/pick-a-study-destination/usa-students.jpg",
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
      id: "United Kingdom",
      code: "GB",
      svgClass: "United Kingdom",
      country: "United Kingdom",
      image: "/pick-a-study-destination/uk-students.jpg",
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
      svgClass: "Canada",
      country: "Canada",
      image: "/pick-a-study-destination/canada-students.jpg",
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
      svgClass: "Australia",
      country: "Australia",
      image: "/pick-a-study-destination/australia-students.jpg",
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
      id: "Germany",
      code: "DE",
      svgClass: "Germany",
      country: "Germany",
      image: "/pick-a-study-destination/germany-students.jpg",
      keyBenefits: [
        "Low or no tuition fees at public universities",
        "World-leading engineering and technology programs",
        "Strong industry connections and internship opportunities",
        "Post-study work visa for 18 months"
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
    }
  ];

  const [selectedCountry, setSelectedCountry] = useState(studyDestinations[0]);
  const [hoveredCountry, setHoveredCountry] = useState(null);
  const [worldMapLoaded, setWorldMapLoaded] = useState(false);

  // Handle country selection from map
  const handleCountryClick = (countryClass) => {
    const country = studyDestinations.find(dest => dest.svgClass === countryClass);
    if (country) {
      setSelectedCountry(country);
    }
  };

  // Handle country hover
  const handleCountryHover = (countryClass, isHovering) => {
    const allCountryNames = Object.values(countryList);
    const isCountryOnMap = allCountryNames.includes(countryClass);

    if (isHovering) {
      if (isCountryOnMap) {
        setHoveredCountry(countryClass);
      }
    } else {
      setHoveredCountry(null);
    }
  };

  // Setup map interactions after component mounts
  useEffect(() => {
    if (!mapSvg) return;

    const setupMapInteractions = () => {
      // Get all country paths
      const countryPaths = document.querySelectorAll('#world-map path');
      const allCountryNames = Object.values(countryList);

      countryPaths.forEach(path => {
        const countryClass = path.getAttribute('class');
        const isCountryOnMap = allCountryNames.includes(countryClass);

        if (isCountryOnMap) {
          // Make study destinations interactive
          path.style.cursor = 'pointer';
          path.style.transition = 'all 0.3s ease';

          // Add click handler
          path.addEventListener('click', () => handleCountryClick(countryClass));

          // Add hover handlers
          path.addEventListener('mouseenter', () => handleCountryHover(countryClass, true));
          path.addEventListener('mouseleave', () => handleCountryHover(countryClass, false));
        }
      });

      setWorldMapLoaded(true);
    };

    // Setup interactions when map is loaded
    const timer = setTimeout(setupMapInteractions, 100);
    return () => clearTimeout(timer);
  }, [mapSvg]);

  // Update map styling based on selection/hover
  useEffect(() => {
    if (!worldMapLoaded) return;
    const updateMapStyling = () => {
      const countryPaths = document.querySelectorAll('#world-map path');
      const allCountryNames = Object.values(countryList);

      countryPaths.forEach(path => {
        const countryClass = path.getAttribute('class');
        const isCountryOnMap = allCountryNames.includes(countryClass);

        if (isCountryOnMap) {
          // Reset styles
          path.style.fill = '';
          path.style.stroke = '';
          path.style.strokeWidth = '';

          if (selectedCountry?.svgClass === countryClass) {
            // Selected country styling
            path.style.fill = '#3b82f6';
            path.style.stroke = '#1d4ed8';
            path.style.strokeWidth = '2';
          } else if (hoveredCountry === countryClass) {
            // Hovered country styling
            path.style.fill = '#60a5fa';
            path.style.stroke = '#3b82f6';
            path.style.strokeWidth = '1.5';
          } else {
            // Default study destination styling
            path.style.fill = '#e2e8f0';
            path.style.stroke = '#94a3b8';
            path.style.strokeWidth = '1';
          }
        }
      });
    };

    updateMapStyling();
  }, [selectedCountry, hoveredCountry, worldMapLoaded]);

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
        <div className="grid lg:grid-cols-5 gap-8 items-start">

          {/* Interactive World Map */}
          <div className="lg:col-span-3 relative">
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
              <div className="relative w-full aspect-[7/4] bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl overflow-hidden">
                {/* Ocean/Water background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100"></div>

                {/* Real World Map SVG */}
                <div
                  id="world-map"
                  className="w-full h-full absolute inset-0"
                  dangerouslySetInnerHTML={{
                    __html: mapSvg
                  }}
                />

                {/* Interactive destination markers */}
                {studyDestinations.map((destination) => (
                  <div
                    key={destination.id}
                    className={`absolute pointer-events-none transition-all duration-300 ${selectedCountry?.id === destination.id ? 'z-30' : 'z-20'
                      }`}
                  >
                    {/* Tooltip */}
                    <div className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap transition-all duration-200 shadow-lg ${hoveredCountry === destination.svgClass || selectedCountry?.id === destination.id
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-2 pointer-events-none'
                      }`}>
                      {destination.country}
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Country Information Panel */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden sticky top-8">
              {/* Country Image */}
              <div className="relative h-48 bg-gradient-to-br from-primary-100 to-secondary-100">
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                <div className="absolute bottom-4 left-6 text-white">
                  <h3 className="text-2xl font-bold">{selectedCountry.country}</h3>
                </div>
              </div>

              <div className="p-6">
                {/* Key Benefits */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Why Choose {selectedCountry.country}?</h4>
                  <ul className="space-y-2">
                    {selectedCountry.keyBenefits.map((benefit, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-secondary-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-700 text-sm leading-relaxed">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Highlights */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Highlights</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedCountry.highlights.map((highlight, index) => {
                      const IconComponent = highlight.icon;
                      return (
                        <div key={index} className={`flex items-center px-3 py-2 rounded-lg text-xs font-medium ${highlight.color}`}>
                          <IconComponent className="w-4 h-4 mr-2" />
                          {highlight.text}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="mb-6 p-4 bg-gray-50 rounded-xl">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-secondary-600">{selectedCountry.stats.universities}</div>
                      <div className="text-xs text-gray-600">Universities</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-secondary-600">{selectedCountry.stats.visaSuccessRate}%</div>
                      <div className="text-xs text-gray-600">Visa Success</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-secondary-600">{selectedCountry.stats.averageCost}</div>
                      <div className="text-xs text-gray-600">Annual Cost</div>
                    </div>
                  </div>
                </div>

                {/* Scholarships Info */}
                <div className="mb-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200">
                  <h5 className="font-semibold text-gray-900 mb-2 flex items-center">
                    <Award className="w-4 h-4 mr-2 text-yellow-600" />
                    Scholarship Opportunities
                  </h5>
                  <p className="text-sm text-gray-700">{selectedCountry.scholarships}</p>
                </div>

                {/* CTA Button */}
                <button className="w-full bg-gradient-to-r from-secondary-600 to-accent-600 hover:from-secondary-700 hover:to-accent-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl">
                  Explore {selectedCountry.country} Programs →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CountriesSection;


