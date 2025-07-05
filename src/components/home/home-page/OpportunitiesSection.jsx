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
            description: 'Explore funding opportunities for your education',
            route: '/all-scholarships',
            buttonText: 'View All Scholarships'
        },
        {
            id: 'jobs',
            label: 'Job Opportunities',
            description: 'Discover career opportunities worldwide',
            route: '/job-opportunities',
            buttonText: 'View All Job Opportunities'
        },
        {
            id: 'visas',
            label: 'Visa Guides',
            description: 'Get guidance for your visa application process',
            route: '/visa-application-guidelines',
            buttonText: 'View All Visa Guidelines'
        },
        {
            id: 'courses',
            label: 'Courses',
            description: 'Find courses to enhance your skills',
            route: '/all-courses',
            buttonText: 'View All Courses'
        }
    ];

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

                {/* Tab Navigation */}
                <div className="flex flex-wrap justify-center mb-8 bg-white rounded-2xl p-2 shadow-lg border border-gray-200 max-w-4xl mx-auto">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => handleTabChange(tab.id)}
                            className={`flex-1 min-w-[120px] px-4 py-3 rounded-xl font-semibold text-sm md:text-base transition-all duration-300 transform hover:scale-105 ${activeTab === tab.id
                                    ? 'bg-gradient-to-r from-secondary-600 to-accent-600 text-white shadow-lg'
                                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                                }`}
                        >
                            {tab.label}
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
