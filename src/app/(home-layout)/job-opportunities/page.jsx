"use client";
import { useEffect, useState } from 'react';
import Loader from '@/components/ui/Loader/Loader';
import { fetchOpportunities } from '@/lib/opportunitiesOperation';
import JobGrid from '@/components/home/job/JobGrid';


export default function JobSection() {
  try {
    const [job, setJob] = useState([]);
    const [loading, setLoading] = useState(false);
  
    // Fetch blogs from the server
    useEffect(() => {
          const loadJob = async () => {
            setLoading(true);
            try {
              const data = await fetchOpportunities(500, "job"); // Fetching job opportunities
              setJob(data);
              setLoading(false);
            } catch (err) {
              console.error("Error loading job:", err);
              setError("Unable to load job at the moment.");
            }
          };
      
          loadJob();
        }, []);
  
    if (!loading && job.length === 0) {
      return (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">No job Opportunities Found</h2>
            <p className="text-gray-600">It seems there are no job opportunities available at the moment.</p>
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
              All Job Opportunities
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
             Explore our curated selection of job opportunities designed to support your career growth and help you achieve your professional goals.
            </p>
          </div>

          {/* job Grid */}
          <JobGrid job={job} />

          
        </div>
      </section>
    );
  } catch (error) {
    console.error('Error in jobSection:', error);
    return (
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">All Job Opportunities</h2>
          <p className="text-red-500">Error loading Job Opportunities. Please try again later.</p>
        </div>
      </section>
    );
  }
}
