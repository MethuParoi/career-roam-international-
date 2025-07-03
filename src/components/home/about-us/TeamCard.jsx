"use client";

import React from 'react';
import Image from 'next/image';

const TeamMemberCard = ({
  name,
  designation,
  background,
  image,
  socialLinks = {}
}) => {
  return (
    <div className="bg-white shadow-xl rounded-lg overflow-hidden group hover:scale-105 transition-all duration-300 hover:shadow-2xl">
      {/* Profile Image */}
      <div className="relative h-64 sm:h-72 md:h-80 overflow-hidden">
        <Image
          src={image}
          alt={`${name} - ${designation}`}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Social links overlay */}
        {/* {Object?.keys(socialLinks).length > 0 && (
          <div className="absolute bottom-4 left-4 right-4 flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {socialLinks.linkedin && (
              <a
                href={socialLinks.linkedin}
                className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors duration-200"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            )}
            {socialLinks.email && (
              <a
                href={`mailto:${socialLinks.email}`}
                className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors duration-200"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 7.89a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            )}
          </div>
        )} */}
      </div> 

      {/* Card Content */}
      <div className="p-4 md:p-6">
        {/* Name and Designation */}
        <div className="text-center mb-4">
          <h3 className="text-lg md:text-xl font-bold text-neutral-900 mb-1">
            {name}
          </h3>
          <p className="text-sm md:text-base text-secondary-600 font-medium">
            {designation}
          </p>
        </div>

        {/* Background/Bio */}
        <div className="text-center">
          <p className="text-xs md:text-sm text-gray-500 leading-relaxed line-clamp-4">
            {background}
          </p>
        </div>

        {/* View Profile Button */}
        <div className="mt-4 text-center">
          <button
          onClick={() => window.open(socialLinks, '_blank')}
          className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-secondary-500 to-accent-500 text-white text-sm font-medium rounded-full hover:from-secondary-600 hover:to-accent-600 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl cursor-pointer">
            View Profile
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TeamMemberCard;
