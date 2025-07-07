"use client";

import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        name: "Sarah Johnson",
        program: "Master's in Computer Science",
        university: "University of Toronto",
        country: "Canada",
        image: "/testimonials/sarah.jpg",
        rating: 5,
        text: "CareerRoam made my dream of studying in Canada a reality. Their guidance through the visa process was exceptional, and I secured a scholarship that covered 80% of my tuition!",
        year: "2023"
    },
    {
        id: 2,
        name: "Ahmed Hassan",
        program: "MBA",
        university: "London Business School",
        country: "UK",
        image: "/testimonials/ahmed.jpg",
        rating: 5,
        text: "The team's expertise in UK education systems helped me navigate the complex application process. I'm now working at a top consulting firm in London.",
        year: "2023"
    },
    {
        id: 3,
        name: "Maria Garcia",
        program: "PhD in Environmental Science",
        university: "ETH Zurich",
        country: "Switzerland",
        image: "/testimonials/maria.jpg",
        rating: 5,
        text: "From university selection to visa approval, CareerRoam supported me every step of the way. Their scholarship guidance helped me secure full funding for my PhD.",
        year: "2024"
    },
    {
        id: 4,
        name: "David Chen",
        program: "Engineering",
        university: "University of Melbourne",
        country: "Australia",
        image: "/testimonials/david.jpg",
        rating: 5,
        text: "Thanks to CareerRoam's career guidance, I not only got accepted to my dream university but also landed an internship before graduation. Truly life-changing!",
        year: "2024"
    },
    {
        id: 5,
        name: "Priya Sharma",
        program: "Medicine",
        university: "University of Auckland",
        country: "New Zealand",
        image: "/testimonials/priya.jpg",
        rating: 5,
        text: "Their personalized approach and deep knowledge of international education helped me secure admission to medical school. The team is incredibly supportive and professional.",
        year: "2023"
    }
];

export default function TestimonialsSection() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(true);
    const [isPaused, setIsPaused] = useState(false);
    const carouselRef = useRef(null);
    const [itemWidth, setItemWidth] = useState(400); 
    const [gap, setGap] = useState(24); 

    useEffect(() => {
    const updateItemWidth = () => {
        const width = window.innerWidth; // Get the current window width
        setItemWidth(width < 768 ? 320 : 400);
        setGap(width < 768 ? 16 : 24);
    };

    updateItemWidth(); // Set initial width
    window.addEventListener('resize', updateItemWidth); // Update width on resize

    return () => {
        window.removeEventListener('resize', updateItemWidth); // Cleanup event listener
    };
    }, []);
    const totalWidth = itemWidth + gap;

    // Create infinite loop by duplicating testimonials
    const extendedTestimonials = [...testimonials, ...testimonials, ...testimonials];

    // Auto-scroll continuously to the right
    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            setCurrentIndex(prev => {
                const newIndex = prev + 1;

                // Reset to start of second set when reaching end of second set
                if (newIndex >= testimonials.length * 2) {
                    // Temporarily disable transition for instant reset
                    setTimeout(() => {
                        setIsTransitioning(false);
                        setCurrentIndex(testimonials.length);
                        // Re-enable transition after reset
                        setTimeout(() => setIsTransitioning(true), 50);
                    }, 500);
                    return newIndex;
                }

                return newIndex;
            });
        }, 3000);

        return () => clearInterval(interval);
    }, [isPaused]);

    const nextSlide = () => {
        setCurrentIndex(prev => {
            const newIndex = prev + 1;
            if (newIndex >= testimonials.length * 2) {
                setTimeout(() => {
                    setIsTransitioning(false);
                    setCurrentIndex(testimonials.length);
                    setTimeout(() => setIsTransitioning(true), 50);
                }, 500);
            }
            return newIndex;
        });
    };

    const prevSlide = () => {
        setCurrentIndex(prev => {
            if (prev <= testimonials.length) {
                setIsTransitioning(false);
                const newIndex = testimonials.length * 2 - 1;
                setCurrentIndex(newIndex);
                setTimeout(() => setIsTransitioning(true), 50);
                return newIndex;
            }
            return prev - 1;
        });
    };

    const goToSlide = (index) => {
        setCurrentIndex(testimonials.length + index);
    };

    return (
        <section className="py-16 bg-gradient-to-br from-primary-50 via-neutral-50 to-secondary-50 overflow-hidden">
            <div className="container mx-auto px-4 max-w-7xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-neutral-900 leading-tight mb-4 md:mb-6 px-4">
                        Success
                        <span className="bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent"> Stories</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Hear from students who transformed their careers with our guidance
                    </p>
                </div>

                {/* Carousel Container */}
                <div className="relative">
                    <div
                        className=""
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                    >
                        {/* Infinite Scroll Container */}

                        <div
                            ref={carouselRef}
                            className={`flex ${isTransitioning ? 'transition-transform duration-500 ease-in-out' : ''}`}
                            style={{
                                transform: `translateX(-${currentIndex * totalWidth}px)`,
                                gap: `${gap}px`
                            }}
                        >
                            {extendedTestimonials.map((testimonial, index) => (
                                <div
                                    key={`${testimonial.id}-${Math.floor(index / testimonials.length)}`}
                                    className="flex-shrink-0"
                                    style={{ width: `${itemWidth}px` }}
                                >
                                    <div className="bg-white rounded-3xl shadow-lg hover:shadow-xl p-6 h-80 relative overflow-hidden group transition-all duration-300 hover-lift border border-gray-100">
                                        {/* Background Gradient - matching site theme */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-secondary-50 opacity-30"></div>

                                        {/* Quote Icon */}
                                        <Quote className="absolute top-4 right-4 w-8 h-8 text-secondary-300 group-hover:text-secondary-400 transition-colors duration-300" />

                                        <div className="relative z-10 h-full flex flex-col">
                                            {/* Student Info */}
                                            <div className="flex items-center mb-4">
                                                <div className="relative">
                                                    <div className="w-12 h-12 bg-gradient-to-br from-secondary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-md">
                                                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                                                    </div>
                                                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary-500 rounded-full border-2 border-white flex items-center justify-center">
                                                        <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                        </svg>
                                                    </div>
                                                </div>
                                                <div className="ml-3">
                                                    <h3 className="text-lg font-bold text-neutral-900">{testimonial.name}</h3>
                                                    <p className="text-secondary-600 font-medium text-sm">{testimonial.program}</p>
                                                    <p className="text-gray-600 text-xs">{testimonial.university}, {testimonial.country}</p>
                                                </div>
                                            </div>

                                            {/* Rating */}
                                            <div className="flex items-center mb-4">
                                                {[...Array(testimonial.rating)].map((_, i) => (
                                                    <Star key={i} className="w-4 h-4 text-primary-500 fill-current" />
                                                ))}
                                                <span className="ml-2 text-gray-600 text-xs">Class of {testimonial.year}</span>
                                            </div>

                                            {/* Testimonial Text */}
                                            <blockquote className="text-gray-700 text-sm leading-relaxed italic flex-1">
                                                "{testimonial.text}"
                                            </blockquote>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation Controls - Dots and Buttons */}
            <div className="flex justify-center items-center space-x-6 mt-8">
                {/* Previous Button */}
                <button
                    onClick={prevSlide}
                    className="backdrop-blur-md bg-white/40 hover:bg-white/60 border border-white/50 hover:border-secondary-300 rounded-xl p-3 shadow-lg hover:shadow-xl transition-all duration-300 group"
                    aria-label="Previous testimonial"
                >
                    <ChevronLeft className="w-5 h-5 text-gray-600 group-hover:text-secondary-600 transition-colors duration-300" />
                </button>

                {/* Dots Indicator */}
                <div className="hidden md:flex space-x-2">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`h-2 rounded-full transition-all duration-300 ${(currentIndex % testimonials.length) === index
                                ? 'bg-secondary-600 w-6'
                                : 'bg-gray-300 hover:bg-gray-400 w-2'
                                }`}
                            aria-label={`Go to testimonial ${index + 1}`}
                        />
                    ))}
                </div>

                {/* Next Button */}
                <button
                    onClick={nextSlide}
                    className="backdrop-blur-md bg-white/40 hover:bg-white/60 border border-white/50 hover:border-secondary-300 rounded-xl p-3 shadow-lg hover:shadow-xl transition-all duration-300 group"
                    aria-label="Next testimonial"
                >
                    <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-secondary-600 transition-colors duration-300" />
                </button>
            </div>

            {/* Call to Action */}
            <div className="text-center mt-12">
                <p className="text-gray-600 mb-6">Ready to write your own success story?</p>
                <button className="bg-gradient-to-r from-secondary-600 to-accent-600 hover:from-secondary-700 hover:to-accent-700 text-white font-semibold px-8 py-3 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl">
                    Start Your Journey Today
                </button>
            </div>

        </section>
    );
}
