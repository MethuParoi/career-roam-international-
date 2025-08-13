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
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Background texture overlay */}
      <div
        className="fixed inset-0 top-0 -z-50 opacity-100"
        style={{
          backgroundImage: "url('/hero/hero.avif')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      ></div>

      {/* Enhanced cinematic gradient overlay for better contrast and depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-800/60 to-slate-900/50"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40"></div>

      {/* Background decorative elements - enhanced with better positioning and subtle effects */}
      <div className="bg-primary-400/15 absolute top-20 right-20 h-32 w-32 animate-pulse rounded-full blur-2xl"></div>
      <div className="bg-accent-400/15 absolute bottom-32 left-20 h-24 w-24 animate-bounce rounded-full blur-xl"></div>
      <div className="bg-secondary-400/15 animate-float absolute top-1/3 left-1/4 h-16 w-16 rounded-full blur-lg"></div>
      <div className="bg-primary-300/10 absolute top-2/3 right-1/3 h-20 w-20 animate-pulse rounded-full blur-xl"></div>

      <div className="relative z-10 container mx-auto px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="flex min-h-screen flex-col items-center justify-center text-center">
          {/* Content Container */}
          <div
            className={`mx-auto max-w-4xl transform transition-all duration-1000 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            {/* Main Headline - Enhanced with better typography and text glow */}
            <h1 className="mb-4 px-2 text-4xl leading-tight font-bold text-neutral-100 sm:mb-6 md:text-5xl lg:text-6xl xl:text-7xl">
              Turn Your
              <br />
              <span className="from-secondary-600 to-accent-600 bg-gradient-to-r bg-clip-text text-transparent">
                Career Abroad Dream
              </span>
              <br /> Into Reality
            </h1>

            {/* Subheadline - Enhanced readability with text shadow */}
            <p
              className={`text-accent-500 text-shadow mx-auto mb-12 max-w-3xl text-lg leading-relaxed transition-all delay-200 duration-1000 md:text-xl lg:text-2xl ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            >
              Your one-stop solution for verified global opportunities. Expert
              support to help you study, work, and grow abroad.
            </p>

            {/* Process Steps - Replacing the ambiguous "journey" container */}
            <div
              className={`mb-12 transition-all delay-300 duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-8">
                {processSteps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={index}
                      className={`group hover:shadow-primary-500/20 relative rounded-xl border border-white/30 bg-slate-800/50 p-4 backdrop-blur-xl transition-all duration-500 hover:scale-105 hover:bg-slate-700/60 hover:shadow-2xl md:rounded-2xl md:p-6 ${step.delay} animate-fade-in-up cursor-pointer`}
                    >
                      {/* Step connector line */}
                      {index < processSteps.length - 1 && (
                        <div className="absolute top-1/2 -right-4 hidden h-0.5 w-8 -translate-y-1/2 transform bg-gradient-to-r from-white/60 to-transparent md:block"></div>
                      )}

                      {/* Step number - Enhanced integration */}
                      <div className="from-secondary-500 to-accent-500 absolute -top-3 -left-3 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white/20 bg-gradient-to-r text-sm font-bold text-white shadow-lg md:-top-4 md:-left-4 md:h-10 md:w-10 md:text-lg">
                        {index + 1}
                      </div>

                      {/* Icon and Title container - Side by side on mobile, stacked on desktop */}
                      <div className="mb-3 flex flex-row items-center justify-center gap-3 md:mb-4 md:flex-col md:items-center md:gap-0">
                        {/* Icon */}
                        <div className="flex-shrink-0">
                          <div className="from-primary-400/30 to-accent-400/30 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br transition-transform duration-300 group-hover:scale-110 md:h-16 md:w-16">
                            <Icon className="h-6 w-6 text-white drop-shadow-lg md:h-8 md:w-8" />
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="group-hover:text-primary-300 text-2xl font-semibold text-white drop-shadow-sm transition-colors md:mt-3 md:mb-2 md:text-xl">
                          {step.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="text-sm leading-relaxed text-white/90 drop-shadow-sm md:text-lg">
                        {step.description}
                      </p>

                      {/* Hover glow effect */}
                      <div className="from-secondary-500/0 via-accent-500/0 to-primary-500/0 group-hover:from-secondary-500/10 group-hover:via-accent-500/10 group-hover:to-primary-500/10 pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-r transition-all duration-500 md:rounded-2xl"></div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTA Buttons - Smaller and side by side on mobile */}
            <div
              className={`mb-12 flex flex-row justify-center gap-2 px-4 transition-all delay-500 duration-1000 sm:gap-4 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            >
              <button
                onClick={() =>
                  window.open(
                    "https://calendar.app.google/5yoj2E5Yuj9Jhzmt6",
                    "_blank",
                  )
                }
                className="group from-secondary-600 to-accent-600 hover:shadow-secondary-500/50 inline-flex flex-1 transform cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-gradient-to-r px-3 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-2xl sm:flex-none sm:rounded-xl sm:px-8 sm:py-4 sm:text-base"
              >
                <span className="sm:hidden">Consultation</span>
                <span className="hidden sm:inline">
                  Start Free Consultation
                </span>
                <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1 sm:ml-2 sm:h-5 sm:w-5" />
              </button>

              <Link
                href="/our-services"
                className="group inline-flex flex-1 transform items-center justify-center rounded-lg border-2 border-white/60 bg-slate-800/80 px-3 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:border-white/80 hover:bg-slate-700/90 hover:shadow-lg sm:flex-none sm:rounded-xl sm:px-8 sm:py-4 sm:text-base"
              >
                <span className="sm:hidden">Services</span>
                <span className="hidden sm:inline">Explore Services</span>
                <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1 sm:ml-2 sm:h-5 sm:w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
