"use client";
import { Button } from '@/components/ui/Navigation/Button';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Loader from '@/components/ui/Loader/Loader';
import { fetchServices } from '@/lib/servicesOperations';
import ServiceGrid from '@/components/home/services/ServiceGrid';

export default function ServicesSection() {
  const router = useRouter();
   const [projects, setProjects] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
  
    useEffect(() => {
      const loadProjects = async () => {
        setLoading(true);
        try {
          const data = await fetchServices(); 
          setProjects(data);
          setLoading(false);
        } catch (err) {
          console.error("Error loading services:", err);
          setError("Unable to load services at the moment.");
        }
      };
  
      loadProjects();
    }, []);

    if (loading) {
      return (
        <section className="py-16 bg-gray-50 container mx-auto px-4 max-w-7xl">
          <Loader/>
        </section>
      );
    }
    

    return (
      <section className="py-16 bg-gradient-to-br from-primary-50 via-neutral-50 to-secondary-50 ">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-neutral-900 leading-tight mb-4 md:mb-6 px-4">
              Our
               <span className="bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent"> Services</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our top services designed to help you achieve your career goals and aspirations.
            </p>
          </div>

          {/* service Grid */}
          <ServiceGrid projects={projects} />

          
        </div>
      </section>
    );
  
}
