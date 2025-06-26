"use client";
import { useEffect, useState } from 'react';

import Loader from '@/components/ui/Loader/Loader';
import { fetchScholarshipBySlug } from '@/lib/scholarshipOperation';

export default function ScholarshipDetailPage({ params }) {
  const [scholarship, setScholarship] = useState();
  const [loading, setLoading] = useState(false);
  
    // Fetch scholarships from the server
    useEffect(() => {
      window.scrollTo(0, 0); // Scroll to top on page load
          const loadScholarships = async () => {
            setLoading(true);
            try {
              // const resolvedParams = await params;
              // const slug = resolvedParams?.projectSlug;
              const scholarship = await fetchScholarshipBySlug(params.slug);
              setScholarship(scholarship);
              setLoading(false);
            } catch (err) {
              console.error("Error loading scholarship:", err);
              setError("Unable to load scholarship at the moment.");
            }
          };
      
          loadScholarships();
        }, []);
  
    if (!loading && !scholarship) {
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
    <article className="container mx-auto px-4 py-12 max-w-5xl">
      <img
        src={scholarship.featuredImage || '/placeholder.jpg'}
        alt={scholarship.title}
        className="w-full h-72 object-cover rounded-lg mb-6"
      />
      <h1 className="text-4xl font-bold mb-2">{scholarship.title}</h1>
      <div className="flex items-center mb-4 text-gray-500 text-sm">
        <span>By {scholarship.author}</span>
        {scholarship.publishTime && (
          <span className="ml-4">
            {new Date(scholarship.publishTime).toLocaleDateString()}
          </span>
        )}
      </div>
      <div
        className="prose max-w-none mx-4 lg:mx-0"
        dangerouslySetInnerHTML={{ __html: scholarship.content }}
      />
    </article>
  );
}
