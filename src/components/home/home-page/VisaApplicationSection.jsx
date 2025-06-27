"use client";
import { Button } from '@/components/ui/Navigation/Button';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Loader from '@/components/ui/Loader/Loader';
import { fetchOpportunities } from '@/lib/opportunitiesOperation';
import VisaGrid from '../visa-application/VisaGrid';

export default function VisaApplicationSection() {
  const router = useRouter();
  const [visa, setVisa] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
    useEffect(() => {
      const loadVisa = async () => {
        setLoading(true);
        try {
          const data = await fetchOpportunities(3, "visa-application"); // Fetching visa opportunities
          setVisa(data);
          setLoading(false);
        } catch (err) {
          console.error("Error loading visa:", err);
          setError("Unable to load visa at the moment.");
        }
      };
  
      loadVisa();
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
              Featured Visa Application Guidelines
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our curated selection of visa application guidelines designed to support your international journey and help you achieve your goals.
            </p>
          </div>

          {/* Visa Grid */}
          <VisaGrid visa={visa} />

          {/* View All visa application Button */}
          {visa.length > 0 && (
            <div className="flex justify-center">
            <Button
              onClick={() => router.push("/visa-application-guidelines")}
              className="self-center mt-10"
              variant="default"
              size="default"
            >
              View All Visa Guidelines
            </Button>
          </div>
          )}
        </div>
      </section>
    );
  
}
