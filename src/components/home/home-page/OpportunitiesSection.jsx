"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Navigation/Button';
import { useRouter } from 'next/navigation';
import Loader from '@/components/ui/Loader/Loader';

// Import grid components
import ScholarshipGrid from '../scholarship/ScholarshipGrid';
import JobGrid from '../job/JobGrid';
import VisaGrid from '../visa-application/VisaGrid';
import CourseGrid from '../courses/CourseGrid';

// Import fetch functions
import { fetchOpportunities } from '@/lib/opportunitiesOperation';
import { fetchAllCourses } from '@/lib/courseOperations';

export default function OpportunitiesSection() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('scholarships');
    const [isMobile, setIsMobile] = useState(false);
    const [data, setData] = useState({
        scholarships: [],
        jobs: [],
        visas: [],
        courses: []
    });
    const [loading, setLoading] = useState({
        scholarships: false,
        jobs: false,
        visas: false,
        courses: false
    });
    const [error, setError] = useState('');

    const tabs = [
        {
            id: 'scholarships',
            label: 'Scholarships',
            smallLabel: 'Scholarships',
            description: 'Explore funding opportunities for your education',
            route: '/all-scholarships',
            buttonText: 'View All Scholarships'
        },
        {
            id: 'jobs',
            label: 'Job Opportunities',
            smallLabel: 'Job',
            description: 'Discover career opportunities worldwide',
            route: '/job-opportunities',
            buttonText: 'View All Job Opportunities'
        },
        {
            id: 'visas',
            label: 'Visa Guides',
            smallLabel: 'Visa',
            description: 'Get guidance for your visa application process',
            route: '/visa-application-guidelines',
            buttonText: 'View All Visa Guidelines'
        },
        {
            id: 'courses',
            label: 'Courses',
            smallLabel: 'Courses',
            description: 'Find courses to enhance your skills',
            route: '/all-courses',
            buttonText: 'View All Courses'
        }
    ];

    //Change label for small screen
    useEffect(() => {
    const updateItemWidth = () => {
        const width = window.innerWidth; // Get the current window width
        setIsMobile(width < 600 ? true : false);
    };

    updateItemWidth(); // Set initial width
    window.addEventListener('resize', updateItemWidth); // Update width on resize

    return () => {
        window.removeEventListener('resize', updateItemWidth); // Cleanup event listener
    };
    }, []);

    // Fetch data for each tab
    const fetchTabData = async (tabId) => {
        setLoading(prev => ({ ...prev, [tabId]: true }));
        setError('');

        try {
            let fetchedData = [];

            switch (tabId) {
                case 'scholarships':
                    fetchedData = await fetchOpportunities(3, "scholarship");
                    break;
                case 'jobs':
                    fetchedData = await fetchOpportunities(3, "job");
                    break;
                case 'visas':
                    fetchedData = await fetchOpportunities(3, "visa-application");
                    break;
                case 'courses':
                    fetchedData = await fetchAllCourses(3);
                    break;
                default:
                    break;
            }

            setData(prev => ({ ...prev, [tabId]: fetchedData }));
        } catch (err) {
            console.error(`Error loading ${tabId}:`, err);
            setError(`Unable to load ${tabId} at the moment.`);
        } finally {
            setLoading(prev => ({ ...prev, [tabId]: false }));
        }
    };

    // Fetch initial data
    useEffect(() => {
        fetchTabData('scholarships');
    }, []);



    // Handle tab change
    const handleTabChange = (tabId) => {
        setActiveTab(tabId);

        // Only fetch if data hasn't been loaded yet
        if (data[tabId].length === 0 && !loading[tabId]) {
            fetchTabData(tabId);
        }
    };

    const activeTabData = tabs.find(tab => tab.id === activeTab);
    const currentData = data[activeTab];
    const isLoading = loading[activeTab];

    const renderGrid = () => {
        if (isLoading) {
            return (
                <div className="flex justify-center py-12">
                    <Loader />
                </div>
            );
        }

        if (error) {
            return (
                <div className="text-center py-12">
                    <p className="text-red-500">{error}</p>
                </div>
            );
        }

        if (currentData.length === 0) {
            return (
                <div className="text-center py-12">
                    <p className="text-gray-500">No {activeTab} available at the moment.</p>
                </div>
            );
        }

        switch (activeTab) {
            case 'scholarships':
                return <ScholarshipGrid scholarship={currentData} />;
            case 'jobs':
                return <JobGrid job={currentData} />;
            case 'visas':
                return <VisaGrid visa={currentData} />;
            case 'courses':
                return <CourseGrid course={currentData} />;
            default:
                return null;
        }
    };

    return (
        <section className="py-16 bg-gradient-to-br from-primary-50 via-neutral-50 to-secondary-50">
            <div className="container mx-auto px-4 max-w-7xl">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-neutral-900 leading-tight mb-4 md:mb-6 px-4">
                        Find Your
                        <span className="bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent"> Path</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8">
                        Explore opportunities tailored to your goals. Choose from scholarships, jobs, visa guidance, and courses to advance your international career.
                    </p>
                </div>

                {/* Enhanced Tab Navigation */}
                <div className="flex flex-wrap justify-center mb-8 bg-white rounded-2xl p-1 shadow-lg border border-gray-200 max-w-6xl mx-auto">
                    {tabs.map((tab, index) => (
                        <button
                            key={tab.id}
                            onClick={() => handleTabChange(tab.id)}
                            className={`group relative overflow-hidden flex-1 min-w-[160px] px-6 py-3 rounded-xl text-center transition-all duration-300 transform hover:scale-[1.02] ${activeTab === tab.id
                                    ? 'bg-gradient-to-r from-secondary-500 via-secondary-600 to-accent-600 text-white shadow-lg shadow-secondary-500/20'
                                    : 'text-gray-700 hover:text-gray-900 hover:bg-gradient-to-r hover:from-primary-50 hover:to-secondary-50 hover:shadow-sm'
                                }`}
                        >
                            {/* Subtle Background Pattern */}
                            <div className={`absolute inset-0 opacity-3 ${activeTab === tab.id ? 'bg-white' : 'bg-gradient-to-r from-secondary-100 to-accent-100'
                                }`}>
                                <div className="absolute top-0 right-0 w-8 h-8 rounded-full bg-current transform translate-x-3 -translate-y-3"></div>
                            </div>

                            {/* Content - Horizontal Layout */}
                            <div className="relative z-10 flex items-center justify-center space-x-3">
                                {/* Small Icon/Number Badge */}
                                <div className={`inline-flex items-center justify-center w-6 h-6 rounded-lg font-bold text-xs transition-all duration-300 ${activeTab === tab.id
                                        ? 'bg-white/20 backdrop-blur-sm text-white'
                                        : 'bg-gradient-to-r from-secondary-100 to-accent-100 text-secondary-700 group-hover:from-secondary-200 group-hover:to-accent-200'
                                    }`}>
                                    {index + 1}
                                </div>

                                {/* Tab Label */}
                                <h3 className={`font-semibold text-sm md:text-base transition-colors duration-300 ${activeTab === tab.id ? 'text-white' : 'text-gray-900 group-hover:text-secondary-700'
                                    }`}>
                                    {isMobile ? tab.smallLabel : tab.label}
                                </h3>
                            </div>

                            {/* Active Indicator */}
                            {activeTab === tab.id && (
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-400 to-primary-400 rounded-b-xl"></div>
                            )}

                            {/* Loading Indicator */}
                            {loading[tab.id] && (
                                <div className="absolute top-1 right-2 w-3 h-3">
                                    <div className="animate-spin rounded-full h-3 w-3 border border-current border-t-transparent"></div>
                                </div>
                            )}

                            {/* Hover Effect Overlay */}
                            <div className={`absolute inset-0 bg-gradient-to-r from-secondary-600/3 to-accent-600/3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl ${activeTab === tab.id ? 'hidden' : ''
                                }`}></div>
                        </button>
                    ))}
                </div>

                {/* Tab Description */}
                <div className="text-center mb-8">
                    <p className="text-gray-600 text-lg">
                        {activeTabData?.description}
                    </p>
                </div>

                {/* Content Grid */}
                <div className="mb-10">
                    {renderGrid()}
                </div>

                {/* View All Button */}
                {currentData.length > 0 && !isLoading && !error && (
                    <div className="flex justify-center">
                        <Button
                            onClick={() => router.push(activeTabData.route)}
                            className="bg-gradient-to-r from-secondary-600 to-accent-600 text-white font-semibold hover:text-gray-100 rounded-lg transition-all duration-300 text-sm md:text-base cursor-pointer shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                            variant="default"
                            size="default"
                        >
                            {activeTabData.buttonText}
                        </Button>
                    </div>
                )}
            </div>
        </section>
    );
}
