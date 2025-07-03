// components/sections/TeamSection.jsx
"use client";

import React, { useEffect, useState } from 'react';
import TeamMemberCard from './TeamCard';
import {aboutUsData} from "../../../data/aboutUsData";
import ScheduleMeet from '@/components/ui/ScheduleMeet';
import { fetchAllAdmins } from '@/lib/teamManagement';
import Loader from '@/components/ui/Loader/Loader';

const TeamSection = () => {
  const [teamMember, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchTeamMembers = async () => {
    try {
      setLoading(true);
      const teamMembers = await fetchAllAdmins();
      setLoading(false);
      setTeamMembers(teamMembers);
    } catch (error) {
      setLoading(false);
      setTeamMembers([]);
      console.error('Error fetching team members:', error);
    }
  }

  useEffect(() => {
    fetchTeamMembers();
  }, []);

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-primary-50 via-neutral-50 to-secondary-50 relative overflow-hidden">
      {
        loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-opacity-50 z-20">
            <div>
              <Loader/>
            </div>
          </div>
        )
      }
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
            Meet the 
            <span className="bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent"> Team</span>
          </h2>
          
          <p className="text-base md:text-lg lg:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-6 md:mb-8 px-4">
            We’re the people behind CareerRoam — a friendly team working to help you study, work, and grow abroad.
            From sharing the latest opportunities to guiding you through applications, each of us is here to support your journey. Get to know us and see who’s helping you go global!
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8 mb-8 md:mb-12 mx-8 lg:mx-12">
          {teamMember.map((member) => (
            <TeamMemberCard
              key={member.id}
              name={member.name}
              designation={member.designation}
              background={member.description}
              image={member.img}
              socialLinks={member.link}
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
