'use client';

import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { X, Upload } from 'lucide-react';
import { uploadFile } from '../../../lib/storage';
import RichTextEditor from '../../ui/RichTextEditor';
import { toast } from 'react-toastify';
import { updateScholarship } from '@/lib/scholarshipOperation';

export default function UpdateScholarshipModal({ scholarship, refresh, onClose }) {
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
    reset
  } = useForm({
    defaultValues: {
      title: '',
      slug: '',
      content: '',
      author: '',
      tags: '',
      featuredImage: '',
      country: '',
      scholarshipType: '',   
     }
  });

  // Watch title for automatic slug generation
  const watchedTitle = watch('title');

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  // Auto-generate slug when title changes
  useEffect(() => {
    if (watchedTitle) {
      setValue('slug', generateSlug(watchedTitle));
    }
  }, [watchedTitle, setValue]);

  useEffect(() => {
    if (scholarship) {
      reset({
        title: scholarship.title || '',
        slug: scholarship.slug || '',
        content: scholarship.content || '',
        author: scholarship.author || '',
        tags: scholarship.tags || '',
        featuredImage: scholarship.featuredImage || '',
        country: scholarship.country || '',
        scholarshipType: scholarship.scholarshipType || ''
      });
      setImagePreview(scholarship.featuredImage || null);
    }
  }, [scholarship, reset]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);

    try {
      let featuredImageUrl = data.featuredImage;

      // Upload new image if selected
      if (imageFile) {
        try {
          const uploadedFile = await uploadFile(imageFile);
          const endpoint = process.env.NEXT_PUBLIC_ENDPOINT;
          const bucketId = uploadedFile.bucketId;
          const fileId = uploadedFile.$id;
          const projectId = process.env.NEXT_PUBLIC_PROJECT_ID;
          
          featuredImageUrl = `${endpoint}/storage/buckets/${bucketId}/files/${fileId}/view?project=${projectId}&mode=admin`;
        } catch (uploadError) {
          console.error('Error uploading image:', uploadError);
          toast.error('Failed to upload image. Please try again.');
          setLoading(false);
          return;
        }
      }

      const payload = {
        title: data.title.trim(),
        slug: data.slug.trim(),
        content: data.content,
        author: data.author.trim(),
        tags: data.tags.trim(),
        featuredImage: featuredImageUrl,
        country: data.country.trim(),
        scholarshipType: data.scholarshipType.trim(),
        };

      // Validate required fields
      if (!payload.title || !payload.content || !payload.author) {
        throw new Error('Title, content, and author are required');
      }

    //   const handleUpdateBlog = async (updatedData) => {
    //       try {
    //         const updatedBlog = await updateBlog(selectedBlog.$id, updatedData);
    //         setBlogs(blogs.map(b => b.$id === selectedBlog.$id ? updatedBlog : b));
    //         setShowEditModal(false);
    //         setSelectedBlog(null);
    //       } catch (error) {
    //         console.error('Error updating blog:', error);
    //         alert('Failed to update blog. Please try again.');
    //       }
    //     };

      const updatedScholarship = await updateScholarship(scholarship.$id, payload);
    //   await onSave(payload);
        if (updatedScholarship.status === "success") {
            toast.success('scholarship updated successfully!');
            onClose();
            refresh(); // Refresh the scholarship list after update
        }
      

    } catch (error) {
      console.error('Error updating scholarship:', error);
      toast.error('Failed to update scholarship. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-neutral-200">
          <h2 className="text-xl font-semibold text-gray-900">Edit Scholarship</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Scholarship Title *
            </label>
            <input
              type="text"
              {...register('title', { 
                required: 'Title is required',
                minLength: { value: 5, message: 'Title must be at least 5 characters' }
              })}
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
            )}
          </div>

          {/* Slug */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              URL Slug *
            </label>
            <input
              type="text"
              {...register('slug', { 
                required: 'Slug is required',
                pattern: {
                  value: /^[a-z0-9-]+$/,
                  message: 'Slug can only contain lowercase letters, numbers, and hyphens'
                }
              })}
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="auto-generated-from-title"
            />
            {errors.slug && (
              <p className="mt-1 text-sm text-red-600">{errors.slug.message}</p>
            )}
          </div>

          {/* Author */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Author *
            </label>
            <input
              type="text"
              {...register('author', { 
                required: 'Author is required'
              })}
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            {errors.author && (
              <p className="mt-1 text-sm text-red-600">{errors.author.message}</p>
            )}
          </div>

          {/* Country */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Country
            </label>
            <textarea
              {...register('country')}
              rows={1}
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Enter Country"
            />
          </div>

          {/* Scholarship Type */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Scholarship Type *
                </label>
                <select
                    {...register('scholarshipType', { 
                    required: 'Scholarship Type is required',
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                    <option value="" disabled selected>
                    Select Scholarship Type
                    </option>
                    <option value="full-funded">Full Funded</option>
                    <option value="partially-funded">Partially Funded</option>
                    {/* <option value="Athletic">Athletic</option>
                    <option value="Minority">Minority</option>
                    <option value="International">International</option> */}
                </select>
                {errors.scholarshipType && (
                    <p className="mt-1 text-sm text-red-600">{errors.scholarshipType.message}</p>
                )}
            </div>

          {/* Rich Text Content */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Scholarship Details Info *
            </label>
            <Controller
              name="content"
              control={control}
              rules={{ 
                required: 'Scholarship Details is required',
                minLength: { value: 50, message: 'Scholarship Details must be at least 50 characters' }
              }}
              render={({ field }) => (
                <RichTextEditor
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Write Scholarship Details here..."
                />
              )}
            />
            {errors.content && (
              <p className="mt-1 text-sm text-red-600">{errors.content.message}</p>
            )}
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tags
            </label>
            <input
              type="text"
              {...register('tags')}
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="technology, web development, react (comma-separated)"
            />
          </div>

          {/* Featured Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Featured Image
            </label>
            <div className="space-y-4">
              {imagePreview && (
                <div className="w-32 h-24 rounded-lg overflow-hidden border border-neutral-200">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="flex items-center space-x-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="inline-flex items-center px-4 py-2 border border-neutral-200 rounded-lg hover:bg-neutral-50 cursor-pointer transition-colors"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Choose New Image
                </label>
              </div>
            </div>
          </div>

          {/* Publish Status */}
          {/* <div className="flex items-center">
            <input
              type="checkbox"
              id="isPublished"
              {...register('isPublished')}
              className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
            />
            <label htmlFor="isPublished" className="ml-2 block text-sm text-gray-700">
              Publish this scholarship post
            </label>
          </div> */}

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-4 pt-6 border-t border-neutral-200">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-primary text-gray-900 font-medium rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Updating...' : 'Update scholarship'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
