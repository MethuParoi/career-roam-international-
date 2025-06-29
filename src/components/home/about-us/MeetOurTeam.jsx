// components/sections/TeamSection.jsx
"use client";

import React from 'react';
import TeamMemberCard from './TeamCard';
import {aboutUsData} from "../../../data/aboutUsData";

const TeamSection = () => {

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-primary-50 via-neutral-50 to-secondary-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-16 md:top-20 right-10 md:right-20 w-24 h-24 md:w-40 md:h-40 bg-primary-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 md:bottom-32 left-8 md:left-16 w-20 h-20 md:w-32 md:h-32 bg-accent-200 rounded-full opacity-30 animate-bounce"></div>
      <div className="absolute top-1/2 left-1/4 md:left-1/3 w-12 h-12 md:w-20 md:h-20 bg-secondary-200 rounded-full opacity-25 animate-float"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center px-3 py-2 md:px-4 md:py-2 bg-gradient-to-r from-secondary-500 to-accent-500 text-white text-xs md:text-sm font-medium rounded-full mb-4 md:mb-6 shadow-lg">
            <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-primary-400 rounded-full mr-2 animate-ping"></span>
            Our Expert Team
          </div>
          
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-neutral-900 leading-tight mb-4 md:mb-6 px-4">
            Meet Our 
            <span className="bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent"> Education Experts</span>
          </h2>
          
          <p className="text-base md:text-lg lg:text-xl text-neutral-700 max-w-3xl mx-auto leading-relaxed mb-6 md:mb-8 px-4">
            Our dedicated team of education consultants, visa specialists, and academic advisors are here to guide you through every step of your study abroad journey.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8 mb-8 md:mb-12">
          {aboutUsData.meetTheTeam.teamMembers.map((member) => (
            <TeamMemberCard
              key={member.id}
              name={member.name}
              designation={member.designation}
              background={member.background}
              image={member.image}
              socialLinks={member.socialLinks}
            />
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-28 text-center bg-white/70 backdrop-blur-sm rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg mx-4 md:mx-0">
          <h3 className="text-xl md:text-2xl font-bold text-neutral-900 mb-3 md:mb-4">
            Ready to Start Your Journey?
          </h3>
          <p className="text-sm md:text-base text-neutral-700 mb-4 md:mb-6 max-w-2xl mx-auto px-2">
            Our expert team is ready to provide personalized guidance for your study abroad goals. Schedule a free consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <button className="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-secondary-500 to-secondary-600 hover:from-secondary-600 hover:to-secondary-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 text-sm md:text-base">
              Schedule Free Consultation
              <svg className="ml-2 w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </button>
            <button className="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 border-2 border-accent-400 text-accent-600 hover:bg-accent-400 hover:text-white font-semibold rounded-lg transition-all duration-300 text-sm md:text-base">
              Contact Our Team
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
