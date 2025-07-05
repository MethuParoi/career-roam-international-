"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageCircle, FileText, Rocket } from 'lucide-react';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Process steps data
  const processSteps = [
    {
      icon: MessageCircle,
      title: "Consult",
      description: "Free personalized consultation to identify your goals",
      delay: "delay-100"
    },
    {
      icon: FileText,
      title: "Apply",
      description: "Expert guidance through application processes",
      delay: "delay-200"
    },
    {
      icon: Rocket,
      title: "Launch",
      description: "Start your international career journey",
      delay: "delay-300"
    }
  ];

  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      {/* Background texture overlay */}
      <div
        className="fixed inset-0 opacity-100 -z-50 top-0"
        style={{
          backgroundImage: "url('/hero/hero.avif')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      ></div>

      {/* Enhanced cinematic gradient overlay for better contrast and depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-800/60 to-slate-900/50"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40"></div>

      {/* Background decorative elements - enhanced with better positioning and subtle effects */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-primary-400/15 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-32 left-20 w-24 h-24 bg-accent-400/15 rounded-full blur-xl animate-bounce"></div>
      <div className="absolute top-1/3 left-1/4 w-16 h-16 bg-secondary-400/15 rounded-full blur-lg animate-float"></div>
      <div className="absolute top-2/3 right-1/3 w-20 h-20 bg-primary-300/10 rounded-full blur-xl animate-pulse"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 relative z-10">
        <div className="flex flex-col items-center justify-center min-h-screen text-center">

          {/* Content Container */}
          <div className={`max-w-4xl mx-auto transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}>

            {/* Main Headline - Enhanced with better typography and text glow */}
            <h1 className="text-4xl  md:text-5xl lg:text-6xl xl:text-7xl font-bold text-neutral-100 leading-tight mb-4 sm:mb-6 px-2">
              Turn Your<br />
              <span className="bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent">Career Abroad Dream</span>
              <br /> Into Reality
            </h1>

            {/* Subheadline - Enhanced readability with text shadow */}
            <p className={`text-lg md:text-xl lg:text-2xl text-accent-500 mb-12 leading-relaxed max-w-3xl mx-auto transition-all duration-1000 delay-200 text-shadow ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              Your one-stop solution for verified global opportunities. Expert support to help you study, work, and grow abroad.
            </p>

            {/* Process Steps - Replacing the ambiguous "journey" container */}
            <div className={`mb-12 transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
                {processSteps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={index}
                      className={`group relative backdrop-blur-xl bg-slate-800/50 border border-white/30 rounded-xl md:rounded-2xl p-4 md:p-6 hover:bg-slate-700/60 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-primary-500/20 ${step.delay} animate-fade-in-up cursor-pointer`}
                    >
                      {/* Step connector line */}
                      {index < processSteps.length - 1 && (
                        <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-white/60 to-transparent transform -translate-y-1/2"></div>
                      )}

                      {/* Step number - Enhanced integration */}
                      <div className="absolute -top-3 -left-3 md:-top-4 md:-left-4 w-8 h-8 md:w-10 md:h-10 bg-gradient-to-r from-secondary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-bold text-sm md:text-lg shadow-lg border-2 border-white/20">
                        {index + 1}
                      </div>

                      {/* Icon and Title container - Side by side on mobile, stacked on desktop */}
                      <div className="flex flex-row md:flex-col justify-center items-center md:items-center gap-3 md:gap-0 mb-3 md:mb-4">
                        {/* Icon */}
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-primary-400/30 to-accent-400/30 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/20">
                            <Icon className="w-6 h-6 md:w-8 md:h-8 text-white drop-shadow-lg" />
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-2xl md:text-xl font-semibold text-white md:mb-2 md:mt-3 group-hover:text-primary-300 transition-colors drop-shadow-sm">
                          {step.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="text-white/90 text-sm md:text-lg leading-relaxed drop-shadow-sm">
                        {step.description}
                      </p>

                      {/* Hover glow effect */}
                      <div className="absolute inset-0 rounded-xl md:rounded-2xl bg-gradient-to-r from-secondary-500/0 via-accent-500/0 to-primary-500/0 group-hover:from-secondary-500/10 group-hover:via-accent-500/10 group-hover:to-primary-500/10 transition-all duration-500 pointer-events-none"></div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTA Buttons - Smaller and side by side on mobile */}
            <div className={`flex flex-row gap-2 sm:gap-4 justify-center mb-12 transition-all duration-1000 delay-500 px-4 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <Link
                href="/consultation"
                className="group inline-flex items-center justify-center px-3 py-2 sm:px-8 sm:py-4 bg-gradient-to-r from-secondary-600 to-accent-600 text-white font-semibold rounded-lg sm:rounded-xl transition-all duration-300 text-xs sm:text-base shadow-lg hover:shadow-2xl hover:shadow-secondary-500/50 transform hover:-translate-y-1 hover:scale-105 border border-white/20 flex-1 sm:flex-none"
              >
                <span className="sm:hidden">Consultation</span>
                <span className="hidden sm:inline">Start Free Consultation</span>
                <ArrowRight className="ml-1 sm:ml-2 w-3 h-3 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/services"
                className="group inline-flex items-center justify-center px-3 py-2 sm:px-8 sm:py-4 bg-slate-800/80 border-2 border-white/60 text-white hover:bg-slate-700/90 hover:border-white/80 font-semibold rounded-lg sm:rounded-xl transition-all duration-300 backdrop-blur-sm hover:shadow-lg hover:scale-105 transform hover:-translate-y-0.5 text-xs sm:text-base flex-1 sm:flex-none"
              >
                <span className="sm:hidden">Services</span>
                <span className="hidden sm:inline">Explore Services</span>
                <ArrowRight className="ml-1 sm:ml-2 w-3 h-3 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
