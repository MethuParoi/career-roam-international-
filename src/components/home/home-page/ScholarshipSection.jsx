"use client";
import { Button } from '@/components/ui/Navigation/Button';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Loader from '@/components/ui/Loader/Loader';
import { fetchOpportunities, fetchScholarship } from '@/lib/opportunitiesOperation';
import ScholarshipGrid from '../scholarship/ScholarshipGrid';

export default function ScholarshipSection() {
  const router = useRouter();
  const [scholarship, setScholarship] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
    useEffect(() => {
      const loadScholarship = async () => {
        setLoading(true);
        try {
          const data = await fetchOpportunities(3, "scholarship"); // Fetching scholarship opportunities
          setScholarship(data);
          setLoading(false);
        } catch (err) {
          console.error("Error loading scholarship:", err);
          setError("Unable to load scholarship at the moment.");
        }
      };
  
      loadScholarship();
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
              Featured Scholarships
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our curated selection of scholarships designed to support your educational journey and help you achieve your academic goals.
            </p>
          </div>

          {/* scholarship Grid */}
          <ScholarshipGrid scholarship={scholarship} />

          {/* View All scholarship Button */}
          {scholarship.length > 0 && (
            <div className="flex justify-center">
            <Button
              onClick={() => router.push("/all-scholarships")}
              className="self-center mt-10"
              variant="default"
              size="default"
            >
              View All Scholarships
            </Button>
          </div>
          )}
        </div>
      </section>
    );
  
}
