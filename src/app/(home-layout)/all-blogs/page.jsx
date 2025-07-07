"use client";
import { fetchBlogs } from '@/lib/fetchBlog';
import BlogGrid from '../../../components/home/blog/BlogGrid';
import { useEffect, useState } from 'react';
import Loader from '@/components/ui/Loader/Loader';
import AllBlogGrid from '@/components/home/blog/AllBlogGrid';

export default function BlogSection() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [regionFilter, setRegionFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  try {
    // Fetch blogs from the server
    useEffect(() => {
          const loadBlogs = async () => {
            setLoading(true);
            try {
              const data = await fetchBlogs(); 
              setBlogs(data);
              setLoading(false);
            } catch (err) {
              console.error("Error loading blogs:", err);
              setError("Unable to load blogs at the moment.");
            }
          };
      
          loadBlogs();
        }, []);

      const filteredBlogs = blogs.filter((item) => {
      const matchesRegion = regionFilter === 'all' || item.category === regionFilter;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        (item.content && item.content.toLowerCase().includes(query));
      return matchesRegion && matchesSearch;
    });

    const handleClear = () => {
      setRegionFilter('all');
      setSearchQuery('');
    };
  
    
    if (loading) {
      return (
        <section className="py-16 bg-gray-50 container mx-auto px-4 max-w-7xl">
          <Loader/>
        </section>
      );
    }


    return (
      <section className="py-16 bg-gradient-to-br from-primary-50 via-neutral-50 to-secondary-50">
        <div className='container mx-auto px-4 max-w-7xl'>
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-neutral-900 leading-tight mb-4 md:mb-6 px-4">
              All 
              <span className="bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent"> Blogs</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Find everything you need — all in one place. Learn from real Success Stories, get practical tools in Free Resources, stay ahead with insights on Technology & Innovation, and explore global trends in Finance & Business and more in the Others section.
            </p>
          </div>

          {/* controls: region, search, clear */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <select
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="border-2 border-secondary-400 bg-accent-100 text-gray-600 font-medium rounded px-3 py-2"
              >
                <option value="all">All Category</option>
                <option value="Free Resources">Free Resources</option>
                <option value="Finance & Business">Finance & Business</option>
                {/* <option value="Success Stories">Success Stories</option> */}
                <option value="Technology & Innovation">Technology & Innovation</option>
                <option value="US">US</option>
                <option value="Europe">Europe</option>
                <option value="UK">UK</option>
                <option value="Canada">Canada</option>
                <option value="Australia">Australia</option>
                <option value="Asia">Asia</option>
                <option value="Middle East">Middle East</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search blogs..."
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

          {/* Blog Grid */}
          {filteredBlogs.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 text-xl font-semibold">
                No blogs found matching your criteria.
              </p>
            </div>
          ) : (
          <AllBlogGrid blog={filteredBlogs} />
          )}

          
        </div>
      </section>
    );
  } catch (error) {
    console.error('Error in BlogsSection:', error);
    return (
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Featured Blogs</h2>
          <p className="text-red-500">Error loading Blogs. Please try again later.</p>
        </div>
      </section>
    );
  }
}

