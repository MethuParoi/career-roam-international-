'use client';
import ScholarshipTableRow from './ScholarshipTableRow';

export default function ScholarshipTable({ list, refresh, loading }) {
  if (loading)
    return <div className="h-64 flex items-center justify-center">
             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"/>
           </div>;

  return (
    <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden">
      <div className="overflow-x-auto hidden lg:block">
        <table className="w-full min-w-[950px]">
          <thead className="bg-neutral-50 border-b border-neutral-200">
            <tr>
              {['SNo.','Title','Author','Country','Scholarship Type','Published Date','Status','Actions'].map(h=>(
                <th key={h} className={`px-4 py-3 text-xs font-medium text-gray-500 uppercase ${h==='Actions'?'text-right':''}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {list.map((s,i) => (
              <ScholarshipTableRow key={s.$id} sno={i+1} data={s} refresh={refresh}/>
            ))}
          </tbody>
        </table>
      </div>

      {/* mobile cards */}
      <div className="lg:hidden divide-y">
        {list.map((s,i)=><ScholarshipTableRow key={s.$id} mobile sno={i+1} data={s} refresh={refresh}/>)}
      </div>

      {list.length===0 && (
        <div className="p-8 text-center text-gray-500">No scholarships found.</div>
      )}
    </div>
  );
}
