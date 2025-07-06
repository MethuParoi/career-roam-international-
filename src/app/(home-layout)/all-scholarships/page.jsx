"use client";
import { useEffect, useState } from 'react';
import Loader from '@/components/ui/Loader/Loader';
import ScholarshipGrid from '@/components/home/scholarship/ScholarshipGrid';
import { fetchOpportunities } from '@/lib/opportunitiesOperation';
import { useAppContext } from '@/context-api/appContext';

export default function ScholarshipSection() {
  try {
    const {regionFilter, setRegionFilter} = useAppContext();
    const [scholarship, setScholarship] = useState([]);
    const [loading, setLoading] = useState(false);
    // const [regionFilter, setRegionFilter] = useState('all');

    const [fundingFilter, setFundingFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [error, setError] = useState(null);

    // Fetch opportunities
    useEffect(() => {
      const loadScholarship = async () => {
        setLoading(true);
        try {
          const data = await fetchOpportunities(500, 'scholarship');
          setScholarship(data);
        } catch (err) {
          console.error('Error loading scholarship:', err);
          setError('Unable to load scholarships at the moment.');
        } finally {
          setLoading(false);
        }
      };
      loadScholarship();
    }, []);

    // Apply filters and search
    const filteredScholarships = scholarship.filter((item) => {
      const matchesRegion = regionFilter === 'all' || item.region === regionFilter;
      const matchesFunding = fundingFilter === 'all' || item.scholarshipType === fundingFilter;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        (item.content && item.content.toLowerCase().includes(query));
      return matchesRegion && matchesFunding && matchesSearch;
    });

    const handleClear = () => {
      setRegionFilter('all');
      setFundingFilter('all');
      setSearchQuery('');
    };

    if (error) {
      return (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">All Scholarships</h2>
            <p className="text-red-500">{error}</p>
          </div>
        </section>
      );
    }

    if (loading) {
      return (
        <section className="py-16 bg-gray-50 container mx-auto px-4 max-w-7xl">
          <Loader />
        </section>
      );
    }


    return (
      <section className="py-16 bg-gradient-to-br from-primary-50 via-neutral-50 to-secondary-50">
        <div className=' container mx-auto px-4 max-w-7xl'>
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-neutral-900 leading-tight mb-4 md:mb-6 px-4">
              All 
              <span className="bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent"> Scholarships</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Explore our curated selection of scholarships designed to support your educational journey and help you achieve your academic goals.
            </p>
          </div>

          {/* filtering and search feature */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10 gap-4">
            <div className="flex items-center gap-x-5">
              <select
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="border-2 border-secondary-400 bg-accent-100 text-gray-600 font-medium rounded px-3 py-2"
              >
                <option value="all">All Region</option>
                <option value="US">US</option>
                <option value="Europe">Europe</option>
                <option value="UK">UK</option>
                <option value="Canada">Canada</option>
                <option value="Australia">Australia</option>
                <option value="Asia">Asia</option>
                <option value="Middle East">Middle East</option>
                <option value="Other">Other</option>
              </select>

              <select
                value={fundingFilter}
                onChange={(e) => setFundingFilter(e.target.value)}
                className="border-2 border-secondary-400 bg-accent-100 text-gray-600 font-medium rounded px-3 py-2"
              >
                <option value="all">All Funding</option>
                <option value="Fully Funded">Fully Funded</option>
                <option value="Partially Funded">Partially Funded</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search scholarships..."
                className="border-2 border-accent-300 rounded px-3 py-2 w-full sm:w-64"
              />
              <button
                type="button"
                onClick={handleClear}
                className="px-3 py-2 bg-accent-200 rounded text-gray-600 font-medium hover:bg-accent-300 cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>

          {/* scholarship Grid */}
          {filteredScholarships.length === 0 && !loading ? (
            <div className="text-center py-8">
              <p className="text-gray-500 text-xl font-semibold">No scholarships found matching your criteria.</p>
            </div>
          ) : (
            <ScholarshipGrid scholarship={filteredScholarships} />
            )}
          
        </div>
      </section>
    );
  } catch (error) {
    console.error('Error in ScholarshipSection:', error);
    return (
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">All Scholarships</h2>
          <p className="text-red-500">Error loading scholarships. Please try again later.</p>
        </div>
      </section>
    );
  }
}
