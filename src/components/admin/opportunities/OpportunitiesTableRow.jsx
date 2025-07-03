'use client';
import { useState } from 'react';
import { Eye, Edit, Trash2, MoreVertical, Globe } from 'lucide-react';
import UpdateOpportunitiesModal from './UpdateOpportunitiesModal';
import DeleteOpportunitiesModal from './DeleteOpportunitiesModal';

export default function OpportunitiesTableRow({ data, sno, refresh, mobile=false }) {
  const [editOpen,setEditOpen]=useState(false);
  const [delOpen ,setDelOpen ]=useState(false);
  const [menu, setMenu]=useState(false);

  const formatOpportunityType = (type) => {
  return type
    ?.split('-') 
    .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize each word
    .join(' '); 
};


const opportunityType = formatOpportunityType(data.opportunities);

  const row = (
    <>
      <td className="px-4 py-3">{sno}</td>
      <td className="px-4 py-3">{data.title}</td>
      <td className="px-4 py-3">{opportunityType}</td>
      <td className="px-4 py-3">{data.author}</td>
      <td className="px-4 py-3">{data.country}</td>
      <td className="px-4 py-3">{new Date(data.publishTime).toLocaleDateString()}</td>
      {/* <td className="px-4 py-3">
        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
          data.status==='published'?'bg-primary text-gray-900':'bg-neutral-200 text-gray-700'
        }`}>{data.status}</span>
      </td> */}
      <td className="px-4 py-3 text-right">
        <div className="hidden lg:inline-flex space-x-2">
          <button onClick={()=>window.open(`/${data?.opportunities === "scholarship" ? "scholarships" : data?.opportunities === "visa-application" ? "visa-application" : "job"}/${data.slug}`,'_blank')} className="p-2 hover:bg-neutral-100 rounded-lg"><Eye className="h-4 w-4"/></button>
          <button onClick={()=>setEditOpen(true)} className="p-2 hover:bg-neutral-100 rounded-lg"><Edit className="h-4 w-4"/></button>
          <button onClick={()=>setDelOpen(true)} className="p-2 hover:bg-neutral-100 rounded-lg text-red-600"><Trash2 className="h-4 w-4"/></button>
        </div>
        {/* dropdown mobile */}
        <div className="lg:hidden relative">
          <button onClick={()=>setMenu(!menu)} className="p-2"><MoreVertical className="h-4 w-4"/></button>
          {menu && (
            <div className="absolute right-0 mt-2 w-40 bg-white border border-neutral-200 rounded-lg shadow-lg z-10">
              {['View','Update','Delete'].map(act=>(
                <button key={act}
                  onClick={()=>{
                    if(act==='View') window.open(`/${data?.opportunities === "scholarship" ? "scholarships" : data?.opportunities === "visa-application" ? "visa-application" : "job"}/${data.slug}`,'_blank');
                    if(act==='Update') setEditOpen(true);
                    if(act==='Delete') setDelOpen(true);
                    setMenu(false);
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-neutral-50 text-sm">
                  {act}
                </button>
              ))}
            </div>
          )}
        </div>
      </td>
    </>
  );

  return (
    <>
      {mobile ? (
        <div className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold">{data.title}</h3>
              <p className="text-xs text-gray-500">{data.author} • {data.country}</p>
              <p className="text-xs mt-1">{data.type} • {new Date(data.published_at).toLocaleDateString()}</p>
              <span className={`inline-block mt-2 px-2 py-0.5 rounded-full text-xs ${
                data.status==='published'?'bg-primary text-gray-900':'bg-neutral-200 text-gray-700'}`}>
                {data.status}
              </span>
            </div>
            <button onClick={()=>setMenu(!menu)} className="p-2 text-gray-500"><MoreVertical className="h-4 w-4"/></button>
          </div>
          {menu && (
            <div className="mt-2 space-y-1">
              <button onClick={()=>window.open(`/${data?.opportunities === "scholarship" ? "scholarships" : data?.opportunities === "visa-application" ? "visa-application" : "job"}/${data.slug}`,'_blank')} className="flex items-center text-sm w-full py-1"><Eye className="h-4 w-4 mr-2"/>View</button>
              <button onClick={()=>{setEditOpen(true);setMenu(false);}} className="flex items-center text-sm w-full py-1"><Edit className="h-4 w-4 mr-2"/>Update</button>
              <button onClick={()=>{setDelOpen(true);setMenu(false);}} className="flex items-center text-sm w-full py-1 text-red-600"><Trash2 className="h-4 w-4 mr-2"/>Delete</button>
            </div>
          )}
        </div>
      ):(
        <tr>{row}</tr>
      )}

      {editOpen && <UpdateOpportunitiesModal scholarship={data} onClose={()=>setEditOpen(false)} refresh={refresh}/>}
      {delOpen  && <DeleteOpportunitiesModal  data={data} onClose={()=>setDelOpen(false)}  refresh={refresh}/>}
    </>
  );
}
