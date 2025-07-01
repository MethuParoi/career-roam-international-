"use client";
import { useEffect, useState } from 'react';

import Loader from '@/components/ui/Loader/Loader';
import { fetchServicesBySlug } from '@/lib/servicesOperations';

export default function ServicesDetailPage({ params }) {
  const [services, setServices] = useState();
  const [loading, setLoading] = useState(false);
  
    // Fetch services from the server
    useEffect(() => {
      window.scrollTo(0, 0); // Scroll to top on page load
          const loadServices = async () => {
            setLoading(true);
            try {
              // const resolvedParams = await params;
              // const slug = resolvedParams?.projectSlug;
              const services = await fetchServicesBySlug(params.slug);
              setServices(services);
              setLoading(false);
            } catch (err) {
              console.error("Error loading services:", err);
              setError("Unable to load services at the moment.");
            }
          };
      
          loadServices();
        }, []);
  
    if (!loading && !services) {
      return (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">No services Found</h2>
            <p className="text-gray-600">It seems there are no services available at the moment.</p>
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
    <article className="container mx-auto px-4 py-12 max-w-5xl">
      <img
        src={services.image || '/placeholder.jpg'}
        alt={services.title}
        className="w-full h-72 object-cover rounded-lg mb-6"
      />
      <h1 className="text-4xl font-bold mb-2">{services.title}</h1>
      <h3 className="text-md font-medium my-2">{services.subtitle}</h3>
      {/* <div className="flex items-center mb-4 text-gray-500 text-sm">
        <span>By {services.author}</span>
        {services.publishTime && (
          <span className="ml-4">
            {new Date(services.publishTime).toLocaleDateString()}
          </span>
        )}
      </div> */}
      <div
        className="prose max-w-none mx-4 lg:mx-0"
        dangerouslySetInnerHTML={{ __html: services.content }}
      />
    </article>
  );
}
