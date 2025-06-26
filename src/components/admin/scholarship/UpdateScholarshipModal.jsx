'use client';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { X, Save } from 'lucide-react';
import { updateScholarship } from '@/lib/scholarshipOperation';

export default function UpdateScholarshipModal({ data, onClose, refresh }) {
  const [form,setForm]=useState({
    title:data.title, author:data.author, country:data.country,
    type:data.type, status:data.status
  });
  const [saving,setSaving]=useState(false);

  const handle = async e=>{
    e.preventDefault();
    try {
      setSaving(true);
      await updateScholarship(data.$id, form);
      toast.success('Scholarship updated');
      refresh(); onClose();
    } catch(err){ toast.error('Update failed'); }
    finally{ setSaving(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-lg">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="font-semibold text-gray-900">Update Scholarship</h2>
          <button onClick={onClose}><X className="h-5 w-5"/></button>
        </div>
        <form onSubmit={handle} className="p-6 space-y-4">
          {['title','author','country'].map(f=>(
            <input key={f} value={form[f]} onChange={e=>setForm({...form,[f]:e.target.value})}
              placeholder={f.charAt(0).toUpperCase()+f.slice(1)}
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg" />
          ))}
          <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}
            className="w-full px-3 py-2 border border-neutral-200 rounded-lg">
            <option value="Merit">Merit</option><option value="Need">Need</option>
          </select>
          <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}
            className="w-full px-3 py-2 border border-neutral-200 rounded-lg">
            <option value="published">Published</option><option value="draft">Draft</option>
          </select>
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded-lg">Cancel</button>
            <button disabled={saving} className="px-4 py-2 bg-primary text-gray-900 rounded-lg flex items-center">
              {saving?<span className="animate-spin h-4 w-4 mr-2 border-b-2 border-gray-900"/>:<Save className="h-4 w-4 mr-2"/>}
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
