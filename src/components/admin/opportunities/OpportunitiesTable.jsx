'use client';
import Loader from '@/components/ui/Loader/Loader';
import OpportunitiesTableRow from './OpportunitiesTableRow';

export default function OpportunitiesTable({ list, refresh, loading }) {
  if (loading)
    return <div className="h-full flex items-center justify-center">
             <Loader/>
           </div>;

  return (
    <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden">
      <div className="overflow-x-auto hidden lg:block">
        <table className="w-full min-w-[950px]">
          <thead className="bg-neutral-50 border-b border-neutral-200">
            <tr>
              {['SNo.','Title', 'Opportunity Type', 'Author','Country','Published Date','Actions'].map(h=>(
                <th key={h} className={`pr-4 py-3 text-xs font-medium text-gray-500 uppercase ${h==='Actions'?'text-right':''}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {list.map((s,i) => (
              <OpportunitiesTableRow key={s.$id} sno={i+1} data={s} refresh={refresh}/>
            ))}
          </tbody>
        </table>
      </div>

      {/* mobile cards */}
      <div className="lg:hidden divide-y">
        {list.map((s,i)=><OpportunitiesTableRow key={s.$id} mobile sno={i+1} data={s} refresh={refresh}/>)}
      </div>

      {list.length===0 && (
        <div className="p-8 text-center text-gray-500">No Opportunities found.</div>
      )}
    </div>
  );
}
