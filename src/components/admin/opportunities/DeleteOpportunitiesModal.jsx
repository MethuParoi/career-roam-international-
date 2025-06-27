'use client';
import { useState } from 'react';
import { X } from 'lucide-react';
import { toast } from 'react-toastify';
import { deleteScholarship } from '@/lib/opportunitiesOperation';

export default function DeleteOpportunitiesModal({ data, onClose, refresh }) {
  const [del,setDel]=useState(false);
  const handle = async()=>{
    try{
      setDel(true);
      await deleteScholarship(data.$id);
      toast.success('Opportunity deleted');
      refresh(); onClose();
    }catch{toast.error('Delete failed'); setDel(false);}
  };
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-md">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="font-semibold">Delete Opportunity</h2>
          <button onClick={onClose}><X className="h-5 w-5"/></button>
        </div>
        <div className="p-6 space-y-4">
          <p>Are you sure you want to delete <strong>{data.title}</strong>? This action cannot be undone.</p>
          <div className="flex justify-end space-x-3">
            <button onClick={onClose} className="px-4 py-2 border rounded-lg">Cancel</button>
            <button disabled={del} onClick={handle}
              className="px-4 py-2 bg-red-600 text-white rounded-lg">
              {del? 'Deleting…':'Delete'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
