// "use client";
// import { useEffect, useState } from 'react';
// import Loader from '@/components/ui/Loader/Loader';
// import { fetchOpportunities } from '@/lib/opportunitiesOperation';
// import VisaGrid from '@/components/home/visa-application/VisaGrid';


// export default function VisaSection() {
//   try {
//     const [visa, setVisa] = useState([]);
//     const [loading, setLoading] = useState(false);
  
//     // Fetch blogs from the server
//     useEffect(() => {
//           const loadVisa = async () => {
//             setLoading(true);
//             try {
//               const data = await fetchOpportunities(500, "visa-application"); // Fetching visa opportunities
//               setVisa(data);
//               setLoading(false);
//             } catch (err) {
//               console.error("Error loading visa:", err);
//               setError("Unable to load visa at the moment.");
//             }
//           };
      
//           loadVisa();
//         }, []);
  
//     if (!loading && visa.length === 0) {
//       return (
//         <section className="py-16 bg-gray-50">
//           <div className="container mx-auto px-4 text-center">
//             <h2 className="text-3xl font-bold text-gray-800 mb-4">No Visa Application Guideline Found</h2>
//             <p className="text-gray-600">It seems there are no visa application guideline available at the moment.</p>
//           </div>
//         </section>
//       );
//     }
//     if (loading) {
//       return (
//         <section className="py-16 bg-gray-50 container mx-auto px-4 max-w-7xl">
//           <Loader/>
//         </section>
//       );
//     }

//     return (
//       <section className="py-16 bg-gray-50 container mx-auto px-4 max-w-7xl">
//         <div className="">
//           {/* Section Header */}
//           <div className="text-center mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
//               All Visa Application Guideline
//             </h2>
//             <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//                 Explore our curated selection of visa application guidelines designed to support your international journey and help you achieve your goals.
//             </p>
//           </div>

//           {/* visa Grid */}
//           <VisaGrid visa={visa} />

          
//         </div>
//       </section>
//     );
//   } catch (error) {
//     console.error('Error in visaSection:', error);
//     return (
//       <section className="py-16 bg-gray-50">
//         <div className="container mx-auto px-4 text-center">
//           <h2 className="text-3xl font-bold text-gray-800 mb-4">All Visa Application Guideline</h2>
//           <p className="text-red-500">Error loading visa application guideline. Please try again later.</p>
//         </div>
//       </section>
//     );
//   }
// }

"use client";
import { useEffect, useState } from 'react';
import Loader from '@/components/ui/Loader/Loader';
import { fetchOpportunities } from '@/lib/opportunitiesOperation';
import VisaGrid from '@/components/home/visa-application/VisaGrid';

export default function VisaSection() {
  try {
    const [visas, setVisas] = useState([]);
    const [loading, setLoading] = useState(false);
    const [regionFilter, setRegionFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [error, setError] = useState(null);

    // Fetch visa application guidelines
    useEffect(() => {
      const loadVisa = async () => {
        setLoading(true);
        try {
          const data = await fetchOpportunities(500, 'visa-application');
          setVisas(data);
        } catch (err) {
          console.error('Error loading visa:', err);
          setError('Unable to load visa application guidelines at the moment.');
        } finally {
          setLoading(false);
        }
      };
      loadVisa();
    }, []);

    // Filter and search
    const filteredVisas = visas.filter((item) => {
      const matchesRegion = regionFilter === 'all' || item.region === regionFilter;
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

    if (error) {
      return (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">All Visa Application Guidelines</h2>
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
        <div className='container mx-auto px-4 max-w-7xl'>
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-neutral-900 leading-tight mb-4 md:mb-6 px-4">
              All Visa 
              <span className="bg-gradient-to-r from-secondary-600 to-accent-600 bg-clip-text text-transparent"> Application Guidelines</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Explore our curated selection of visa application guidelines designed to support your
              international journey and help you achieve your goals.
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
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search visa guidelines..."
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

          {/* visa Grid */}
          {filteredVisas.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 text-xl font-semibold">
                No visa guidelines found matching your criteria.
              </p>
            </div>
          ) : (
            <VisaGrid visa={filteredVisas} />
          )}
        </div>
      </section>
    );
  } catch (error) {
    console.error('Error in VisaSection:', error);
    return (
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">All Visa Application Guidelines</h2>
          <p className="text-red-500">Error loading visa application guidelines. Please try again later.</p>
        </div>
      </section>
    );
  }
}
