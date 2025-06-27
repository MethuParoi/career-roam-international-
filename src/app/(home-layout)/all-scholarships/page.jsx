"use client";
import { useEffect, useState } from 'react';
import Loader from '@/components/ui/Loader/Loader';
import ScholarshipGrid from '@/components/home/scholarship/ScholarshipGrid';
import { fetchOpportunities } from '@/lib/opportunitiesOperation';

export default function ScholarshipSection() {
  try {
    const [scholarship, setScholarship] = useState([]);
    const [loading, setLoading] = useState(false);
  
    // Fetch blogs from the server
    useEffect(() => {
          const loadScholarship = async () => {
            setLoading(true);
            try {
              const data = await fetchOpportunities(500, "scholarship"); // Fetching scholarship opportunities
              setScholarship(data);
              setLoading(false);
            } catch (err) {
              console.error("Error loading scholarship:", err);
              setError("Unable to load scholarship at the moment.");
            }
          };
      
          loadScholarship();
        }, []);
  
    if (!loading && scholarship.length === 0) {
      return (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">No scholarship Found</h2>
            <p className="text-gray-600">It seems there are no scholarship available at the moment.</p>
          </div>
        </section>
      );
    }
    if (loading) {
      return (
        <section className="py-16 bg-gray-50 container mx-auto px-4 max-w-7xl">
          <Loader/>
        </section>
      );
    }

    return (
      <section className="py-16 bg-gray-50 container mx-auto px-4 max-w-7xl">
        <div className="">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              All Scholarships
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
             Explore our curated selection of scholarships designed to support your educational journey and help you achieve your academic goals.
            </p>
          </div>

          {/* scholarship Grid */}
          <ScholarshipGrid scholarship={scholarship} />

          
        </div>
      </section>
    );
  } catch (error) {
    console.error('Error in scholarshipSection:', error);
    return (
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">All Scholarships</h2>
          <p className="text-red-500">Error loading scholarship. Please try again later.</p>
        </div>
      </section>
    );
  }
}
