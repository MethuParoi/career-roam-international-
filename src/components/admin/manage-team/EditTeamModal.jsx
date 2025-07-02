
'use client';

import { useState, useEffect } from 'react';
import { X, Upload } from 'lucide-react';
import { uploadFile } from '../../../lib/storage';
import { toast } from 'react-toastify';
import RichTextEditor from '@/components/ui/RichTextEditor';
import Loader from '@/components/ui/Loader/Loader';

export default function EditTeamModal({ team, onSave, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    designation: '',
    description: '',
    link: '',
    img: '',
  });
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  // use slug instead of slug
  const [slug, setSlug] = useState(team?.slug || '');

  useEffect(() => {
    if (team) {
      setFormData({
        name: team.name || '',
        email: team.email || '',
        designation: team.designation || '',
        description: team.description || '',
        link: team.link || '',
        img: team.img || ''
      });
      setImagePreview(team.img || null);
    //   setSlug(team.slug || '');
    }
  }, [team]);

//   const generateSlug = (value) => {
//     return value
//       .toLowerCase()
//       .replace(/[^a-z0-9 -]/g, '')
//       .replace(/\s+/g, '-')
//       .replace(/-+/g, '-')
//       .trim();
//   };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    //     // update slug only when title changes
    //     if (name === 'title') {
    //       setSlug(generateSlug(value));
    //     }
  };

  // const handleKeyFeatureChange = (index, value) => {
  //   const newKeyFeatures = [...formData.keyFeatures];
  //   newKeyFeatures[index] = value;
  //   setFormData(prev => ({
  //     ...prev,
  //     keyFeatures: newKeyFeatures
  //   }));
  // };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (ev) => setImagePreview(ev.target.result);
      reader.readAsDataURL(file);
    }
  };


  ///modified handleSubmit function
  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    let imageUrl = formData.image;

    if (imageFile) {
      const uploadedFile = await uploadFile(imageFile);
      const bucketId = uploadedFile.bucketId;
      const fileId = uploadedFile.$id;
      const endpoint = process.env.NEXT_PUBLIC_ENDPOINT; 
      const projectId = process.env.NEXT_PUBLIC_PROJECT_ID;
      imageUrl = `${endpoint}/storage/buckets/${bucketId}/files/${fileId}/view?project=${projectId}&mode=admin`;
    }

    // Build payload - ALWAYS include slug when title is present
    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      designation: formData.designation.trim(),
      description: formData.description.trim(),
      link: formData.link.trim(),
      img: imageUrl,
    };

    // Validate at least one field
    const hasData = payload.name || payload.email || payload.img || payload.designation || payload.description || payload.link;
    if (!hasData) throw new Error('Please provide at least one field to update');

    const response = await onSave(payload);

    if (response?.success === true) {
    //   toast.success('Profile updated successfully!');
      onClose(); // Close modal on success
    }
    

  } catch (err) {
    setLoading(false);
    console.error('Error updating service:', err);
    toast.error('Failed to update user info. Please try again.');
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="fixed inset-0 bg-opacity-50 flex items-center justify-center z-40 p-4">
        {
            loading && (    
                <div className="absolute inset-0 bg-opacity-75 flex items-center justify-center z-50">
                    <Loader/>
                </div>
            )
        }
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-neutral-200">
          <h2 className="text-xl font-semibold text-gray-900">Edit Profile</h2>
          <button onClick={onClose} className="p-2 hover:bg-neutral-100 rounded-lg">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Enter Name*</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          {/* email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Enter Email *</label>
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* designation */}
          <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter Designation *
              </label>
              <input
              type="text"
              name="designation"
              value={formData.designation}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* description */}
          <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter Description *
              </label>
              <textarea
             
              rows={3}
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Link */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Profile Link</label>
            <input
              type="url"
              name="link"
              value={formData.link}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Profile Image</label>
            <div className="space-y-4">
              {imagePreview && (
                <div className="w-32 h-24 rounded-lg overflow-hidden border border-neutral-200">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
              <div className="flex items-center space-x-4">
                <input
                  type="file"
                  accept="image/*"
                  id="image-upload"
                  onChange={handleImageChange}
                  className="hidden"
                />
                <label htmlFor="image-upload" className="inline-flex items-center px-4 py-2 border border-neutral-200 rounded-lg hover:bg-neutral-50 cursor-pointer">
                  <Upload className="h-4 w-4 mr-2" />
                  Choose New Image
                </label>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-4 pt-6 border-t border-neutral-200">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-neutral-200 rounded-lg hover:bg-neutral-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-primary text-gray-900 font-medium rounded-lg hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Updating...' : 'Update Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
  }
