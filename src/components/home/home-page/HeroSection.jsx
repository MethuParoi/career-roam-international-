"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 overflow-hidden">
      {/* Background texture overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "url('/path-to-your-texture-image.jpg')",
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
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight mb-6">
              Turn Your 
              <span className="bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent"> Education Dreams </span>
              Into Reality
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-neutral-700 mb-8 leading-relaxed max-w-2xl">
              Expert guidance for studying abroad with personalized counseling, university selection, 
              visa assistance, and scholarship support. Your success is our mission.
            </p>

            {/* Statistics */}
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="text-center bg-white/70 backdrop-blur-sm rounded-lg p-4 shadow-sm">
                <div className="text-2xl font-bold text-secondary-600">99%</div>
                <div className="text-sm text-neutral-600">Visa Success Rate</div>
              </div>
              <div className="text-center bg-white/70 backdrop-blur-sm rounded-lg p-4 shadow-sm">
                <div className="text-2xl font-bold text-accent-600">5000+</div>
                <div className="text-sm text-neutral-600">Students Placed</div>
              </div>
              <div className="text-center bg-white/70 backdrop-blur-sm rounded-lg p-4 shadow-sm">
                <div className="text-2xl font-bold text-primary-600">200+</div>
                <div className="text-sm text-neutral-600">Partner Universities</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/consultation" 
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-secondary-500 to-secondary-600 hover:from-secondary-600 hover:to-secondary-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                Start Free Consultation
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              
              <Link href="/services" 
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-accent-400 text-accent-600 hover:bg-accent-400 hover:text-white font-semibold rounded-lg transition-all duration-300">
                Explore Services
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-8 pt-8 border-t border-neutral-300">
              <p className="text-sm text-neutral-600 mb-4">Trusted by students worldwide</p>
              <div className="flex items-center space-x-4">
                <div className="flex -space-x-2">
                  {[1,2,3,4,5].map((i) => (
                    <div key={i} className="w-8 h-8 bg-gradient-to-r from-primary-400 to-accent-400 rounded-full border-2 border-white shadow-sm"></div>
                  ))}
                </div>
                <div className="text-sm text-neutral-700">
                  <span className="font-semibold">1000+</span> successful applications this year
                </div>
              </div>
            </div>
          </div>

          {/* Right Image/Visual */}
          <div className={`flex-1 mt-12 lg:mt-0 transition-all duration-1000 transform ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
          }`}>
            <div className="relative">
              {/* Main illustration container with circular background */}
              <div className="relative">
                {/* Circular background with university logos */}
                <div className="w-96 h-96 mx-auto relative">
                  {/* Green textured background circle */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full shadow-2xl opacity-90"></div>
                  
                  {/* University logo placeholders around the circle */}
                  <div className="absolute inset-0">
                    {/* Top */}
                    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white rounded-lg p-3 shadow-lg">
                      <div className="w-16 h-8 bg-neutral-200 rounded flex items-center justify-center text-xs font-medium text-neutral-600">
                        University
                      </div>
                    </div>
                    
                    {/* Top Right */}
                    <div className="absolute top-16 right-8 bg-white rounded-lg p-3 shadow-lg">
                      <div className="w-16 h-8 bg-neutral-200 rounded flex items-center justify-center text-xs font-medium text-neutral-600">
                        College
                      </div>
                    </div>
                    
                    {/* Right */}
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-lg p-3 shadow-lg">
                      <div className="w-16 h-8 bg-neutral-200 rounded flex items-center justify-center text-xs font-medium text-neutral-600">
                        Institute
                      </div>
                    </div>
                    
                    {/* Bottom Right */}
                    <div className="absolute bottom-16 right-8 bg-white rounded-lg p-3 shadow-lg">
                      <div className="w-16 h-8 bg-neutral-200 rounded flex items-center justify-center text-xs font-medium text-neutral-600">
                        Academy
                      </div>
                    </div>
                    
                    {/* Bottom */}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white rounded-lg p-3 shadow-lg">
                      <div className="w-16 h-8 bg-neutral-200 rounded flex items-center justify-center text-xs font-medium text-neutral-600">
                        School
                      </div>
                    </div>
                    
                    {/* Bottom Left */}
                    <div className="absolute bottom-16 left-8 bg-white rounded-lg p-3 shadow-lg">
                      <div className="w-16 h-8 bg-neutral-200 rounded flex items-center justify-center text-xs font-medium text-neutral-600">
                        Campus
                      </div>
                    </div>
                    
                    {/* Left */}
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-lg p-3 shadow-lg">
                      <div className="w-16 h-8 bg-neutral-200 rounded flex items-center justify-center text-xs font-medium text-neutral-600">
                        Center
                      </div>
                    </div>
                    
                    {/* Top Left */}
                    <div className="absolute top-16 left-8 bg-white rounded-lg p-3 shadow-lg">
                      <div className="w-16 h-8 bg-neutral-200 rounded flex items-center justify-center text-xs font-medium text-neutral-600">
                        College
                      </div>
                    </div>
                  </div>
                  
                  {/* Central student image */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-48 h-48 bg-white rounded-full shadow-xl flex items-center justify-center overflow-hidden">
                      {/* Student image placeholder - replace with actual image */}
                      <Image
                        src="/path-to-your-student-image.jpg" // Replace with your student image path
                        alt="Graduate student with cap"
                        width={192}
                        height={192}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating success message */}
              <div className="absolute -bottom-6 left-8 bg-white rounded-2xl p-4 shadow-xl border-l-4 border-primary-500">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-accent-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-neutral-700">Ready to help you succeed!</span>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-8 -right-4 w-12 h-12 bg-primary-300 rounded-full opacity-60 animate-float"></div>
              <div className="absolute -bottom-4 -right-8 w-8 h-8 bg-secondary-300 rounded-full opacity-50 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
