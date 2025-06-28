"use client";
import { Button } from '@/components/ui/Navigation/Button';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Loader from '@/components/ui/Loader/Loader';
import { fetchOpportunities } from '@/lib/opportunitiesOperation';
import ScholarshipGrid from '../scholarship/ScholarshipGrid';
import JobGrid from '../job/JobGrid';

export default function JobSection() {
  const router = useRouter();
  const [job, setJob] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
    useEffect(() => {
      const loadJob = async () => {
        setLoading(true);
        try {
          const data = await fetchOpportunities(3, "job"); // Fetching job opportunities
          setJob(data);
          setLoading(false);
        } catch (err) {
          console.error("Error loading job:", err);
          setError("Unable to load job at the moment.");
        }
      };
  
      loadJob();
    }, []);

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
              Featured Job Opportunities
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our curated selection of job opportunities designed to support your career growth and help you achieve your professional goals.
            </p>
          </div>

          {/* scholarship Grid */}
          <JobGrid job={job} />

          {/* View All scholarship Button */}
          {job?.length > 0 && (
            <div className="flex justify-center">
            <Button
              onClick={() => router.push("/job-opportunities")}
              className="self-center mt-10"
              variant="default"
              size="default"
            >
              View All Job Opportunities
            </Button>
          </div>
          )}
        </div>
      </section>
    );
  
}
