"use client";
import { useEffect, useState } from 'react';
import Loader from '@/components/ui/Loader/Loader';
import { fetchOpportunities } from '@/lib/opportunitiesOperation';
import JobGrid from '@/components/home/job/JobGrid';

export default function JobSection() {
  try {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [regionFilter, setRegionFilter] = useState('all');
    const [jobTypeFilter, setJobTypeFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [error, setError] = useState(null);

    // Fetch job opportunities
    useEffect(() => {
      const loadJob = async () => {
        setLoading(true);
        try {
          const data = await fetchOpportunities(500, 'job');
          setJobs(data);
        } catch (err) {
          console.error('Error loading jobs:', err);
          setError('Unable to load job opportunities at the moment.');
        } finally {
          setLoading(false);
        }
      };
      loadJob();
    }, []);

    // Filter and search
    const filteredJobs = jobs.filter((item) => {
      const matchesRegion = regionFilter === 'all' || item.region === regionFilter;
      const matchesJobType = jobTypeFilter === 'all' || item.scholarshipType === jobTypeFilter;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        (item.content && item.content.toLowerCase().includes(query));
      return matchesRegion && matchesJobType && matchesSearch;
    });

    const handleClear = () => {
      setRegionFilter('all');
      setJobTypeFilter('all');
      setSearchQuery('');
    };

    if (error) {
      return (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">All Job Opportunities</h2>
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
              All Job 
              <span className="bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent"> Opportunities</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Explore our curated selection of job opportunities designed to support your career
              growth and help you achieve your professional goals.
            </p>
          </div>

          {/* controls: region, job type, search, clear */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-4">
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
                value={jobTypeFilter}
                onChange={(e) => setJobTypeFilter(e.target.value)}
                className="border-2 border-secondary-400 bg-accent-100 text-gray-600 font-medium rounded px-3 py-2"
              >
                <option value="all">All Jobs</option>
                <option value="Internship & Fellowship">Internship & Fellowship</option>
                <option value="Full Time">Full Time</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search jobs..."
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

          {/* job Grid */}
          {filteredJobs.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 text-xl font-semibold">
                No job opportunities found matching your criteria.
              </p>
            </div>
          ) : (
            <JobGrid job={filteredJobs} />
          )}
        </div>
      </section>
    );
  } catch (error) {
    console.error('Error in JobSection:', error);
    return (
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">All Job Opportunities</h2>
          <p className="text-red-500">Error loading job opportunities. Please try again later.</p>
        </div>
      </section>
    );
  }
}

