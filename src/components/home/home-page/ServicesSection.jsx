"use client";
import { Button } from '@/components/ui/Navigation/Button';
import ProjectGrid from '../services/ServiceGrid';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Loader from '@/components/ui/Loader/Loader';
import { fetchServices } from '@/lib/servicesOperations';

export default function ServicesSection() {
  const router = useRouter();
   const [projects, setProjects] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
  
    useEffect(() => {
      const loadProjects = async () => {
        setLoading(true);
        try {
          const data = await fetchServices(3); 
          setProjects(data);
          setLoading(false);
        } catch (err) {
          console.error("Error loading projects:", err);
          setError("Unable to load projects at the moment.");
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
              Featured 
               <span className="bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent"> Services</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our top services designed to help you achieve your career goals and aspirations.
            </p>
          </div>

          {/* Projects Grid */}
          <ProjectGrid projects={projects} />

          {/* View All Projects Button */}
          {projects.length > 0 && (
            <div className="flex justify-center">
            <Button
              onClick={() => router.push("/all-services")}
              className="self-center mt-10 bg-gradient-to-r from-secondary-600 to-accent-600 text-white font-semibold hover:text-gray-100 rounded-lg  transition-all duration-300 text-sm md:text-base cursor-pointer shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              variant="default"
              size="default"
            >
              View All Services
            </Button>
          </div>
          )}
        </div>
      </section>
    );
  
}
