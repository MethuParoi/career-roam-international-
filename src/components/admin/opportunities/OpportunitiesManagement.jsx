'use client';
import { useEffect, useState } from 'react';
import { Plus, BookOpen, Check, Search, Filter } from 'lucide-react';
import OpportunitiesTable from './OpportunitiesTable';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';
import { fetchAllOpportunities } from '@/lib/opportunitiesOperation';

export default function OpportunitiesManagement() {
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const router = useRouter();

  /* initial fetch */
  useEffect(() => { load(); }, []);
  const load = async () => {
    try   { setScholarships(await fetchAllOpportunities()); }
    catch { toast.error('Failed to load scholarships'); }
    finally { setLoading(false); }
  };

  /* filtered list */
  const list = scholarships.filter(s => {
    const q  = search.toLowerCase();
    const ok = s.title.toLowerCase().includes(q) ||
               s.author.toLowerCase().includes(q) ||
               s.country.toLowerCase().includes(q);
    const st = statusFilter === 'all' || s.status === statusFilter;
    return ok && st;
  });

  return (
    <div className="p-6 lg:p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Opportunities Management</h1>
        <p className="text-gray-600">Create, edit or remove opportunities.</p>
      </header>

      {/* controls */}
      <div className="bg-white border border-neutral-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"/>
          <input
            className="w-full pl-10 pr-4 py-2 border border-neutral-200 rounded-lg focus:ring-primary focus:outline-none"
            placeholder="Search …"
            value={search} onChange={e=>setSearch(e.target.value)}
          />
        </div>

        <select
          className="px-4 py-2 border border-neutral-200 rounded-lg focus:ring-primary"
          value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}
        >
          <option value="all">All Status</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>

        <button
          onClick={()=>router.push('/admin/add-opportunities')}
          className="inline-flex items-center px-4 py-2 bg-primary text-gray-900 rounded-lg hover:bg-primary-hover"
        >
          <Plus className="h-4 w-4 mr-2"/> Add Opportunities
        </button>
      </div>

      {/* table */}
      <OpportunitiesTable list={list} refresh={load} loading={loading}/>
    </div>
  );
}
