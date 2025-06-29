// components/sections/TeamSection.jsx
"use client";

import React from 'react';
import TeamMemberCard from './TeamCard';
import {aboutUsData} from "../../../data/aboutUsData";
import ScheduleMeet from '@/components/ui/ScheduleMeet';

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
        <ScheduleMeet/>
      </div>
    </section>
  );
};

export default TeamSection;
