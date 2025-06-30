"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
// import img from 

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative w-full min-h-screen  overflow-hidden">
      {/* Background texture overlay */}
      <div 
        className="absolute inset-0 opacity-100 left-[-300px] sm:left-0"
        style={{
          backgroundImage: "url('/hero/hero.avif')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      ></div>
      
      {/* Background decorative elements */}
      <div className="absolute top-10 right-10 w-32 h-32 bg-primary-200 rounded-full opacity-30 animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-24 h-24 bg-accent-200 rounded-full opacity-40 animate-bounce"></div>
      <div className="absolute top-1/3 left-1/4 w-16 h-16 bg-secondary-200 rounded-full opacity-25 animate-float"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between min-h-[80vh]">
          
          {/* Left Content */}
          <div className={`flex-1 lg:pr-12 transition-all duration-1000 transform ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
          }`}>
            
            {/* Badge/Announcement */}
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-secondary-500 to-accent-500 text-white text-sm font-medium rounded-full mb-6 shadow-lg">
              <span className="w-2 h-2 bg-primary-400 rounded-full mr-2 animate-ping"></span>
              Your Study Abroad Dreams Start Here
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-100 leading-tight mb-6">
              Turn Your 
              <span className="bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent"> Education Dreams </span> 
              <br /> Into Reality
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-teal-700 mb-8 leading-relaxed max-w-2xl">
              Expert guidance for studying abroad with personalized counseling, university selection, 
              visa assistance, and scholarship support. Your success is our mission.
            </p>

            {/* Statistics */}
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="text-center bg-white/20 backdrop-blur-sm rounded-lg p-4 shadow-sm">
                <div className="text-2xl font-bold text-secondary-600">99%</div>
                <div className="text-sm text-secondary-500">Visa Success Rate</div>
              </div>
              <div className="text-center bg-white/20 backdrop-blur-sm rounded-lg p-4 shadow-sm">
                <div className="text-2xl font-bold text-accent-600">5000+</div>
                <div className="text-sm text-accent-600">Students Placed</div>
              </div>
              <div className="text-center bg-white/20 backdrop-blur-sm rounded-lg p-4 shadow-sm">
                <div className="text-2xl font-bold text-primary-600">200+</div>
                <div className="text-sm text-primary-600">Partner Universities</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/consultation" 
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-secondary-600 to-accent-600 text-white font-semibold hover:text-gray-100 rounded-lg  transition-all duration-300 text-sm md:text-base cursor-pointer shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Start Free Consultation
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              
              <Link href="/services" 
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-neutral-100 text-neutral-100 hover:bg-accent-100 hover:text-gray-500 font-semibold rounded-lg transition-all duration-300">
                Explore Services
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-8 pt-8 border-t border-neutral-300">
              <p className="text-sm text-teal-200 mb-4">Trusted by students worldwide</p>
              {/* <div className="flex items-center space-x-4">
                <div className="flex -space-x-2">
                  {[1,2,3,4,5].map((i) => (
                    <div key={i} className="w-8 h-8 bg-gradient-to-r from-primary-400 to-accent-400 rounded-full border-2 border-white shadow-sm flex items-center justify-between">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-icon lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    </div>
                  ))}
                </div>
                <div className="text-sm text-neutral-100">
                  <span className="font-semibold">1000+</span> successful applications this year
                </div>
              </div> */}
            </div>
          </div>

          
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
