"use client";
import { useEffect, useState } from 'react';
import Loader from '@/components/ui/Loader/Loader';
import { fetchOpportunities } from '@/lib/opportunitiesOperation';
import VisaGrid from '@/components/home/visa-application/VisaGrid';


export default function VisaSection() {
  try {
    const [visa, setVisa] = useState([]);
    const [loading, setLoading] = useState(false);
  
    // Fetch blogs from the server
    useEffect(() => {
          const loadVisa = async () => {
            setLoading(true);
            try {
              const data = await fetchOpportunities(500, "visa-application"); // Fetching visa opportunities
              setVisa(data);
              setLoading(false);
            } catch (err) {
              console.error("Error loading visa:", err);
              setError("Unable to load visa at the moment.");
            }
          };
      
          loadVisa();
        }, []);
  
    if (!loading && visa.length === 0) {
      return (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">No Visa Application Guideline Found</h2>
            <p className="text-gray-600">It seems there are no visa application guideline available at the moment.</p>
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
              All Visa Application Guideline
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our curated selection of visa application guidelines designed to support your international journey and help you achieve your goals.
            </p>
          </div>

          {/* visa Grid */}
          <VisaGrid visa={visa} />

          
        </div>
      </section>
    );
  } catch (error) {
    console.error('Error in visaSection:', error);
    return (
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">All Visa Application Guideline</h2>
          <p className="text-red-500">Error loading visa application guideline. Please try again later.</p>
        </div>
      </section>
    );
  }
}
