"use client";
import { useEffect, useState } from 'react';

import Loader from '@/components/ui/Loader/Loader';
import { fetchOpportunitiesBySlug } from '@/lib/opportunitiesOperation';

export default function OpportunitiesDetailPage({ params }) {
  const [opportunities, setOpportunities] = useState();
  const [loading, setLoading] = useState(false);
  
    // Fetch opportunities from the server
    useEffect(() => {
      window.scrollTo(0, 0); // Scroll to top on page load
          const loadOpportunities = async () => {
            setLoading(true);
            try {
              // const resolvedParams = await params;
              // const slug = resolvedParams?.projectSlug;
              const opportunities = await fetchOpportunitiesBySlug(params.slug);
              setOpportunities(opportunities);
              setLoading(false);
            } catch (err) {
              console.error("Error loading opportunities:", err);
              setError("Unable to load opportunities at the moment.");
            }
          };
      
          loadOpportunities();
        }, []);
  
    if (!loading && !opportunities) {
      return (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">No opportunities Found</h2>
            <p className="text-gray-600">It seems there are no opportunities available at the moment.</p>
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
        src={opportunities.featuredImage || '/placeholder.jpg'}
        alt={opportunities.title}
        className="w-full h-72 object-cover rounded-lg mb-6"
      />
      <h1 className="text-4xl font-bold mb-2">{opportunities.title}</h1>
      <div className="flex items-center mb-4 text-gray-500 text-sm">
        <span>By {opportunities.author}</span>
        {opportunities.publishTime && (
          <span className="ml-4">
            {new Date(opportunities.publishTime).toLocaleDateString()}
          </span>
        )}
      </div>
      <div
        className="prose max-w-none mx-4 lg:mx-0"
        dangerouslySetInnerHTML={{ __html: opportunities.content }}
      />
    </article>
  );
}
